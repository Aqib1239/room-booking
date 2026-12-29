const mongoose = require('mongoose');
const { loadEnv } = require('./env');
const { hashPassword } = require('./password');
const Admin = require('./admin');
const Room = require('./room');

loadEnv();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/room-booking';
const ADMIN_USERNAME = process.env.SEED_ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'admin123';

function roomPlaceholder(rno, type, beds, wallColor, accentColor, floorColor) {
  const bedSvg =
    beds === 1
      ? `<rect x="220" y="195" width="200" height="80" rx="8" fill="#ffffff"/>
         <rect x="220" y="185" width="200" height="22" rx="6" fill="${accentColor}"/>
         <rect x="242" y="198" width="66" height="28" rx="6" fill="#e2e8f0"/>
         <rect x="332" y="198" width="66" height="28" rx="6" fill="#e2e8f0"/>`
      : beds === 2
      ? `<rect x="120" y="198" width="165" height="77" rx="8" fill="#ffffff"/>
         <rect x="120" y="188" width="165" height="20" rx="6" fill="${accentColor}"/>
         <rect x="140" y="201" width="125" height="24" rx="6" fill="#e2e8f0"/>
         <rect x="355" y="198" width="165" height="77" rx="8" fill="#ffffff"/>
         <rect x="355" y="188" width="165" height="20" rx="6" fill="${accentColor}"/>
         <rect x="375" y="201" width="125" height="24" rx="6" fill="#e2e8f0"/>`
      : `<rect x="90" y="202" width="130" height="74" rx="7" fill="#ffffff"/>
         <rect x="90" y="193" width="130" height="18" rx="5" fill="${accentColor}"/>
         <rect x="108" y="205" width="94" height="22" rx="5" fill="#e2e8f0"/>
         <rect x="255" y="202" width="130" height="74" rx="7" fill="#ffffff"/>
         <rect x="255" y="193" width="130" height="18" rx="5" fill="${accentColor}"/>
         <rect x="273" y="205" width="94" height="22" rx="5" fill="#e2e8f0"/>
         <rect x="420" y="202" width="130" height="74" rx="7" fill="#ffffff"/>
         <rect x="420" y="193" width="130" height="18" rx="5" fill="${accentColor}"/>
         <rect x="438" y="205" width="94" height="22" rx="5" fill="#e2e8f0"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <rect width="640" height="255" fill="${wallColor}"/>
    <rect y="255" width="640" height="105" fill="${floorColor}"/>
    <rect x="65" y="55" width="140" height="115" rx="6" fill="#dbeafe" stroke="#ffffff" stroke-width="6"/>
    <line x1="135" y1="55" x2="135" y2="170" stroke="#ffffff" stroke-width="4"/>
    <line x1="65" y1="112" x2="205" y2="112" stroke="#ffffff" stroke-width="4"/>
    <rect x="440" y="65" width="130" height="82" rx="4" fill="#ffffff" opacity="0.9"/>
    <rect x="452" y="77" width="106" height="58" rx="2" fill="${accentColor}" opacity="0.85"/>
    <circle cx="320" cy="48" r="14" fill="#fef08a" opacity="0.95"/>
    <line x1="320" y1="0" x2="320" y2="34" stroke="#334155" stroke-width="4"/>
    ${bedSvg}
    <rect x="20" y="20" width="210" height="44" rx="8" fill="rgba(15,23,42,0.72)"/>
    <text x="36" y="49" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#ffffff">Room ${rno} • ${type}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const SAMPLE_ROOMS = [
  { rno: '101', price: 5000, type: '1 Person', status: 'Available', beds: 1, wall: '#334155', accent: '#38bdf8', floor: '#78716c' },
  { rno: '102', price: 8000, type: '2 Person', status: 'Available', beds: 2, wall: '#1e3a5f', accent: '#34d399', floor: '#854d0e' },
  { rno: '103', price: 4500, type: '1 Person', status: 'Available', beds: 1, wall: '#475569', accent: '#f59e0b', floor: '#92400e' },
  { rno: '104', price: 5500, type: '1 Person', status: 'Not Available', beds: 1, wall: '#3f3f46', accent: '#fb7185', floor: '#71717a' },
  { rno: '201', price: 11000, type: '3 Person', status: 'Available', beds: 3, wall: '#3b0764', accent: '#f472b6', floor: '#78350f' },
  { rno: '202', price: 14000, type: '4 Person', status: 'Not Available', beds: 3, wall: '#14532d', accent: '#4ade80', floor: '#713f12' },
  { rno: '203', price: 8500, type: '2 Person', status: 'Available', beds: 2, wall: '#0f4c5c', accent: '#2dd4bf', floor: '#6b7280' },
  { rno: '204', price: 9200, type: '2 Person', status: 'Available', beds: 2, wall: '#1e293b', accent: '#818cf8', floor: '#7c2d12' },
  { rno: '301', price: 12000, type: '3 Person', status: 'Available', beds: 3, wall: '#4c1d95', accent: '#c084fc', floor: '#78716c' },
  { rno: '302', price: 15000, type: '4 Person', status: 'Available', beds: 3, wall: '#164e63', accent: '#22d3ee', floor: '#854d0e' },
  { rno: '303', price: 16500, type: '4 Person', status: 'Available', beds: 3, wall: '#312e81', accent: '#60a5fa', floor: '#64748b' },
  { rno: '304', price: 11500, type: '3 Person', status: 'Not Available', beds: 3, wall: '#581c87', accent: '#fb923c', floor: '#78350f' },
];

async function seed() {
  await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  console.log(`Connected to ${mongoose.connection.name}`);

  const existingAdmin = await Admin.findOne({ username: ADMIN_USERNAME });
  if (!existingAdmin) {
    await new Admin({
      username: ADMIN_USERNAME,
      password: hashPassword(ADMIN_PASSWORD),
    }).save();
    console.log(`Created admin account: ${ADMIN_USERNAME}`);
  } else {
    console.log(`Admin account already exists: ${ADMIN_USERNAME}`);
  }

  let added = 0;
  for (const room of SAMPLE_ROOMS) {
    const exists = await Room.findOne({ rno: room.rno });
    if (exists) continue;
    await new Room({
      rno: room.rno,
      price: room.price,
      type: room.type,
      status: room.status,
      image: roomPlaceholder(room.rno, room.type, room.beds, room.wall, room.accent, room.floor),
    }).save();
    added += 1;
  }

  const totalRooms = await Room.countDocuments();
  console.log(`Added ${added} new room(s); total rooms in DB: ${totalRooms}`);

  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error('Seed failed:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
