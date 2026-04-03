import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is required. Add it in backend/.env.');
  process.exit(1);
}

const PORT = Number(process.env.PORT || 5000);

app.listen(PORT, () => {
  console.log(`Auth API running on http://localhost:${PORT}`);
});
