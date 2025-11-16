import app from './app.js';
import config from './config/index.js';
import { connectMongoose } from './database/mongoose.js';
import ensureAdminUser from './bootstrap/ensureAdminUser.js';

const { port } = config.server;

const startServer = async () => {
  try {
    await connectMongoose();
    console.log('Connected to MongoDB via Mongoose');

    await ensureAdminUser();

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();

