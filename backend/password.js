const crypto = require('crypto');

const SCRYPT_PREFIX = 'scrypt:';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${SCRYPT_PREFIX}${salt}:${derived}`;
}

function verifyPassword(password, storedPassword) {
  if (typeof storedPassword !== 'string' || typeof password !== 'string') {
    return false;
  }

  if (storedPassword.startsWith(SCRYPT_PREFIX)) {
    const [, salt, expectedHex] = storedPassword.split(':');
    if (!salt || !expectedHex) {
      return false;
    }
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) {
      return false;
    }
    return crypto.timingSafeEqual(derived, expected);
  }

  const inputBuf = Buffer.from(password, 'utf8');
  const storedBuf = Buffer.from(storedPassword, 'utf8');
  if (inputBuf.length !== storedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(inputBuf, storedBuf);
}

module.exports = { hashPassword, verifyPassword };
