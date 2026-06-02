require('dotenv').config();

module.exports = {
  secret: process.env.JWT_SECRET || 'fallback_secret_not_for_prod',
  expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  adminKey: process.env.ADMIN_REGISTRATION_KEY || 'admin_secret_2024'
};
