import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USERS_FILE = path.resolve(__dirname, '../../data/users.json');

export const getUsers = async () => {
  const raw = await fs.readFile(USERS_FILE, 'utf-8');
  return JSON.parse(raw);
};

export const saveUsers = async (users) => {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
};
