const pub = (file) => `${process.env.PUBLIC_URL || ''}/images/${file}`;

export const PROPERTY_IMAGES = {
  hero: pub('hero-property.jpg'),
  lounge: pub('property-lounge.jpg'),
};

const TYPE_IMAGE_SETS = {
  '1 Person': [pub('room-1-person.jpg'), pub('room-1-person-alt.jpg')],
  '2 Person': [pub('room-2-person.jpg'), pub('room-2-person-alt.jpg')],
  '3 Person': [pub('room-3-person.jpg'), pub('room-3-person-alt.jpg')],
  '4 Person': [pub('room-4-person-alt.jpg')],
};

const FALLBACK_IMAGES = [
  pub('room-1-person.jpg'),
  pub('room-2-person.jpg'),
  pub('room-3-person.jpg'),
  pub('room-4-person-alt.jpg'),
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function isRealUploadedPhoto(src) {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/svg+xml')) return false;
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  );
}

export function getRoomImage(room) {
  if (room && isRealUploadedPhoto(room.image)) {
    return room.image;
  }
  const type = room?.type || '';
  const key = String(room?.rno || room?._id || type);
  const set = TYPE_IMAGE_SETS[type] || FALLBACK_IMAGES;
  return set[hashString(key) % set.length];
}

export function getRoomImageByType(type) {
  const set = TYPE_IMAGE_SETS[type];
  return set ? set[0] : PROPERTY_IMAGES.lounge;
}

export function formatPrice(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0';
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export function getStatusBadgeClass(status) {
  if (status === 'Available' || status === 'Confirm') return 'rb-badge rb-badge-ok';
  if (status === 'Pending') return 'rb-badge rb-badge-warn';
  return 'rb-badge rb-badge-off';
}

export function formatDuration(duration) {
  const num = Number(duration);
  if (num === 12) return '1 Year';
  if (num === 1) return '1 Month';
  return `${duration} Months`;
}

export function getInitials(name) {
  if (!name || typeof name !== 'string') return 'U';
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() || '').join('') || 'U';
}

export const SHOWCASE_ROOMS = [
  { _id: 'preview-1', rno: '101', type: '1 Person', price: 5000, status: 'Available' },
  { _id: 'preview-2', rno: '102', type: '2 Person', price: 8000, status: 'Available' },
  { _id: 'preview-3', rno: '201', type: '3 Person', price: 11000, status: 'Available' },
  { _id: 'preview-4', rno: '302', type: '4 Person', price: 15000, status: 'Available' },
];
