import dotenv from 'dotenv';

dotenv.config();

const config = {
  server: {
    port: Number(process.env.PORT) || 3000
  },
  mongo: {
    uri: process.env.MONGO_URI || 'mongodb://localhost:27017/tracker',
    dbName: process.env.MONGO_DB || 'tracker'
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'changeme-in-production',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  cors: {
    allowedOrigins: process.env.CORS_ORIGINS
      ? process.env.CORS_ORIGINS.split(',').map(origin => origin.trim()).filter(Boolean)
      : ['*'],
    allowCredentials: process.env.CORS_ALLOW_CREDENTIALS === 'true'
  },
  admin: {
    name: process.env.ADMIN_NAME || 'Administrator',
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD
  },
  email: {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
    from: process.env.EMAIL_FROM
  }
};

export default config;

