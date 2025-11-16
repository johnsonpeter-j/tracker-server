import mongoose from 'mongoose';
import config from '../config/index.js';

const { uri, dbName } = config.mongo;

mongoose.set('strictQuery', true);

export const connectMongoose = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri, {
    dbName
  });

  return mongoose.connection;
};

export const disconnectMongoose = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};

export default {
  connectMongoose,
  disconnectMongoose
};





