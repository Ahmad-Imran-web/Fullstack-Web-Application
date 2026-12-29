import dotenv from 'dotenv';
import app, { connectDB } from './server.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  const connected = await connectDB();

  if (!connected) {
    console.warn('⚠️ MongoDB not connected. Auth/tasks may not work.');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server on http://localhost:${PORT}`);
  });
};

startServer();