import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import zoneRoutes from './routes/zoneRoutes.js';
import violationRoutes from './routes/violationRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import scoreRoutes from './routes/scoreRoutes.js';
import { initSocket } from './services/socketService.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();

  app.get('/', (req, res) => res.json({ message: 'Safe Mobile Guard API' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/zones', zoneRoutes);
  app.use('/api/violations', violationRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/score', scoreRoutes);

  app.use(notFound);
  app.use(errorHandler);

  const server = http.createServer(app);
  // init socket
  try {
    await initSocket(server);
    console.log('Socket.io initialized');
  } catch (err) {
    console.warn('Socket.io init failed:', err.message);
  }

  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})();
