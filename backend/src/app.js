import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import communityRoutes from './routes/communityRoutes.js';

const app = express();
const frontendUrl = globalThis.process?.env?.FRONTEND_URL;

app.use(
  cors({
    origin: frontendUrl
      ? frontendUrl
      : ['http://localhost:5173', 'http://localhost:5174'],
  })
);

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/community', communityRoutes);

app.use((err, _req, res) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
