import config from '../config/index.js';
import { hashPassword } from '../utils/password.js';
import { isValidEmail } from '../utils/validators.js';
import User from '../models/User.js';

const normalizeEmail = (email) => email.trim().toLowerCase();

const ensureAdminUser = async () => {
  const { email, password, name } = config.admin;

  if (!email || !password) {
    console.warn('ADMIN_EMAIL and ADMIN_PASSWORD must be set to auto-create an admin user.');
    return;
  }

  if (!isValidEmail(email)) {
    console.warn('ADMIN_EMAIL is not a valid email address. Skipping admin user creation.');
    return;
  }

  const normalizedEmail = normalizeEmail(email);
  const existingAdmin = await User.findOne({ email: normalizedEmail });

  if (existingAdmin) {
    return;
  }

  const passwordHash = await hashPassword(password);

  await User.create({
    name: name || 'Administrator',
    email: normalizedEmail,
    passwordHash,
    role: 'SUPER_ADMIN',
    isAdmin: true,
    seeded: true
  });

  console.log(`Default admin user created with email ${normalizedEmail}`);
};

export default ensureAdminUser;

