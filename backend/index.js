const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { loadEnv } = require('./env');
const { hashPassword, verifyPassword } = require('./password');

loadEnv();

const app = express();
const PORT = Number(process.env.PORT) || 4500;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/room-booking';

const defaultOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://room-booking-frontend.vercel.app',
];
const configuredOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

const VALID_BOOKING_STATUSES = new Set(['Pending', 'Confirm', 'Canceled']);
const VALID_ROOM_STATUSES = new Set(['Available', 'Not Available']);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      const err = new Error(`Origin ${origin} is not allowed by CORS`);
      err.status = 403;
      return callback(err);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const User = require('./user');
const Feedback = require('./feedback');
const Admin = require('./admin');
const Room = require('./room');
const Booking = require('./booking');

let connectionPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.name}`);
        return conn.connection;
      })
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }
  return connectionPromise;
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function sanitizeUser(doc) {
  const obj = doc && typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  delete obj.password;
  return obj;
}

function parseFiniteNumber(value) {
  if (value === '' || value === null || value === undefined) {
    return NaN;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : NaN;
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Room Booking API is running',
    dbState: mongoose.connection.readyState,
  });
});

app.get('/health', asyncHandler(async (req, res) => {
  try {
    await connectDB();
    res.json({ ok: true, dbState: mongoose.connection.readyState });
  } catch (err) {
    res.status(503).json({ ok: false, dbState: mongoose.connection.readyState, message: 'Database unavailable' });
  }
}));

// Ensure MongoDB connection is ready for all API routes below
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(503).json({ message: 'Database connection failed. Ensure MongoDB is running or MONGO_URI is valid.' });
  }
});

app.post('/signup', asyncHandler(async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const contact = parseFiniteNumber(req.body.contact);
  const gender = typeof req.body.gender === 'string' ? req.body.gender.trim() : '';
  const address = typeof req.body.address === 'string' ? req.body.address.trim() : '';

  if (!name || !email || !password || Number.isNaN(contact) || !gender || !address) {
    return res.status(400).json({ message: 'All registration fields are required' });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  const created = await new User({
    name,
    email,
    password: hashPassword(password),
    contact,
    gender,
    address,
  }).save();

  res.status(201).json(sanitizeUser(created));
}));

app.post('/login', asyncHandler(async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({ message: 'Provide both email and password' });
  }

  const found = await User.findOne({
    email: { $regex: `^${escapeRegex(email)}$`, $options: 'i' },
  });

  if (!found || !verifyPassword(password, found.password)) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json(sanitizeUser(found));
}));

app.post('/feedback', asyncHandler(async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const contact = parseFiniteNumber(req.body.contact);
  const feedbackText = typeof req.body.feedback === 'string' ? req.body.feedback.trim() : '';

  if (!name || !email || Number.isNaN(contact) || !feedbackText) {
    return res.status(400).json({ message: 'All feedback fields are required' });
  }

  const data = await new Feedback({
    name,
    email,
    contact,
    feedback: feedbackText,
  }).save();

  res.status(201).json(data);
}));

app.post('/adminlogin', asyncHandler(async (req, res) => {
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    return res.status(400).json({ message: 'Provide both username and password' });
  }

  const found = await Admin.findOne({ username });
  if (!found || !verifyPassword(password, found.password)) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  res.json(sanitizeUser(found));
}));

app.get('/viewfeedback', asyncHandler(async (req, res) => {
  const data = await Feedback.find();
  res.json(data);
}));

app.delete('/deletefeedback/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid feedback id' });
  }
  const data = await Feedback.deleteOne({ _id: req.params.id });
  if (data.deletedCount === 0) {
    return res.status(404).json({ message: 'Feedback not found' });
  }
  res.json(data);
}));

app.post('/addroom', asyncHandler(async (req, res) => {
  const rno = typeof req.body.rno === 'string' ? req.body.rno.trim() : '';
  const price = parseFiniteNumber(req.body.price);
  const image = typeof req.body.image === 'string' ? req.body.image : '';
  const type = typeof req.body.type === 'string' ? req.body.type.trim() : '';
  const status = typeof req.body.status === 'string' ? req.body.status.trim() : '';

  if (!rno || Number.isNaN(price) || price < 0 || !type || !VALID_ROOM_STATUSES.has(status)) {
    return res.status(400).json({ message: 'Valid room number, price, type, and status are required' });
  }

  const data = await new Room({ rno, price, image, type, status }).save();
  res.status(201).json(data);
}));

app.get('/getroom', asyncHandler(async (req, res) => {
  const data = await Room.find();
  res.json(data);
}));

app.delete('/deleteroom/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id' });
  }
  const data = await Room.deleteOne({ _id: req.params.id });
  if (data.deletedCount === 0) {
    return res.status(404).json({ message: 'Room not found' });
  }
  res.json(data);
}));

app.get('/editroom/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id' });
  }
  const data = await Room.findById(req.params.id);
  if (!data) {
    return res.status(404).json({ message: 'Room not found' });
  }
  res.json(data);
}));

app.put('/updateroom/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid room id' });
  }

  const updates = {};
  if (req.body.rno !== undefined) updates.rno = String(req.body.rno).trim();
  if (req.body.price !== undefined) {
    const price = parseFiniteNumber(req.body.price);
    if (Number.isNaN(price) || price < 0) {
      return res.status(400).json({ message: 'Price must be a non-negative number' });
    }
    updates.price = price;
  }
  if (req.body.image !== undefined) updates.image = String(req.body.image);
  if (req.body.type !== undefined) updates.type = String(req.body.type).trim();
  if (req.body.status !== undefined) {
    const status = String(req.body.status).trim();
    if (!VALID_ROOM_STATUSES.has(status)) {
      return res.status(400).json({ message: 'Invalid room status' });
    }
    updates.status = status;
  }

  const data = await Room.findByIdAndUpdate(
    req.params.id,
    { $set: updates },
    { new: true }
  );
  if (!data) {
    return res.status(404).json({ message: 'Room not found' });
  }
  res.json(data);
}));

app.get('/viewusers', asyncHandler(async (req, res) => {
  const data = await User.find().select('-password');
  res.json(data);
}));

app.delete('/deleteuser/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid user id' });
  }
  const data = await User.deleteOne({ _id: req.params.id });
  if (data.deletedCount === 0) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(data);
}));

app.post('/booking', asyncHandler(async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const contact = parseFiniteNumber(req.body.contact);
  const roomno = typeof req.body.roomno === 'string' ? req.body.roomno.trim() : '';
  const durationNum = parseFiniteNumber(req.body.duration);
  const type = typeof req.body.type === 'string' ? req.body.type.trim() : '';
  const bookingdate = typeof req.body.bookingdate === 'string' ? req.body.bookingdate.trim() : '';
  const rawPrice = parseFiniteNumber(req.body.price);

  if (
    !name ||
    !email ||
    Number.isNaN(contact) ||
    !roomno ||
    Number.isNaN(durationNum) ||
    durationNum <= 0 ||
    !type ||
    !bookingdate
  ) {
    return res.status(400).json({ message: 'All booking fields are required' });
  }

  const matchedRoom = await Room.findOne({ rno: roomno });
  const totalPrice = matchedRoom ? matchedRoom.price * durationNum : rawPrice;
  if (Number.isNaN(totalPrice) || totalPrice < 0) {
    return res.status(400).json({ message: 'Valid booking price is required' });
  }

  const data = await new Booking({
    name,
    email,
    contact,
    roomno,
    price: totalPrice,
    duration: String(durationNum),
    type: matchedRoom ? matchedRoom.type : type,
    bookingdate,
    status: 'Pending',
  }).save();

  res.status(201).json(data);
}));

app.get('/userbooking/:email', asyncHandler(async (req, res) => {
  const email = decodeURIComponent(req.params.email).trim();
  const data = await Booking.find({
    email: { $regex: `^${escapeRegex(email)}$`, $options: 'i' },
  });
  res.json(data);
}));

app.get('/bookings', asyncHandler(async (req, res) => {
  const data = await Booking.find();
  res.json(data);
}));

app.delete('/deletebooking/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid booking id' });
  }
  const data = await Booking.deleteOne({ _id: req.params.id });
  if (data.deletedCount === 0) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  res.json(data);
}));

app.get('/editbooking/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid booking id' });
  }
  const data = await Booking.findById(req.params.id);
  if (!data) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  res.json(data);
}));

app.put('/updatebooking/:id', asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid booking id' });
  }

  const updates = {};
  if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
  if (req.body.email !== undefined) updates.email = String(req.body.email).trim().toLowerCase();
  if (req.body.contact !== undefined) {
    const contact = parseFiniteNumber(req.body.contact);
    if (Number.isNaN(contact)) {
      return res.status(400).json({ message: 'Valid contact number is required' });
    }
    updates.contact = contact;
  }
  const roomNoInput = req.body.roomno !== undefined ? req.body.roomno : req.body.rno;
  if (roomNoInput !== undefined) updates.roomno = String(roomNoInput).trim();
  if (req.body.price !== undefined) {
    const price = parseFiniteNumber(req.body.price);
    if (Number.isNaN(price) || price < 0) {
      return res.status(400).json({ message: 'Valid price is required' });
    }
    updates.price = price;
  }
  if (req.body.duration !== undefined) updates.duration = String(req.body.duration).trim();
  if (req.body.type !== undefined) updates.type = String(req.body.type).trim();
  if (req.body.bookingdate !== undefined) updates.bookingdate = String(req.body.bookingdate).trim();
  if (req.body.status !== undefined) {
    const status = String(req.body.status).trim();
    if (!VALID_BOOKING_STATUSES.has(status)) {
      return res.status(400).json({ message: 'Invalid booking status' });
    }
    updates.status = status;
  }

  const data = await Booking.findByIdAndUpdate(
    req.params.id,
    { $set: updates },
    { new: true }
  );
  if (!data) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  res.json(data);
}));

app.get('/searchbooking/:key', asyncHandler(async (req, res) => {
  const safeKey = escapeRegex(req.params.key);
  const result = await Booking.find({
    $or: [
      { email: { $regex: safeKey, $options: 'i' } },
      { bookingdate: { $regex: safeKey, $options: 'i' } },
      { name: { $regex: safeKey, $options: 'i' } },
      { roomno: { $regex: safeKey, $options: 'i' } },
    ],
  });
  res.json(result);
}));

app.get('/searchroom/:key', asyncHandler(async (req, res) => {
  const safeKey = escapeRegex(req.params.key);
  const result = await Room.find({
    $or: [
      { type: { $regex: safeKey, $options: 'i' } },
      { rno: { $regex: safeKey, $options: 'i' } },
      { status: { $regex: safeKey, $options: 'i' } },
    ],
  });
  res.json(result);
}));

app.use((err, req, res, next) => {
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Uploaded payload is too large' });
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
  const status = err && Number.isInteger(err.status) ? err.status : 500;
  console.error('API Error:', err && err.message ? err.message : err);
  res.status(status).json({ message: status >= 500 ? 'Internal server error' : err.message });
});

if (require.main === module) {
  connectDB()
    .catch((err) => {
      console.error('Initial MongoDB connection failed:', err.message);
    })
    .finally(() => {
      app.listen(PORT, () => {
        console.log(`Room Booking API listening on http://localhost:${PORT}`);
      });
    });
}

module.exports = app;
