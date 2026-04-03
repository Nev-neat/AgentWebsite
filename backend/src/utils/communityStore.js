import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COMMUNITY_FILE = path.resolve(__dirname, '../../data/community.json');

const EMPTY_DATA = {
  ideas: [],
  meta: {
    userDailyVotes: {},
    userIdeaVotes: {},
  },
};

const normalizeData = (data) => ({
  ideas: Array.isArray(data?.ideas) ? data.ideas : [],
  meta: {
    userDailyVotes: data?.meta?.userDailyVotes || {},
    userIdeaVotes: data?.meta?.userIdeaVotes || {},
  },
});

export const getCommunityData = async () => {
  try {
    const raw = await fs.readFile(COMMUNITY_FILE, 'utf-8');
    return normalizeData(JSON.parse(raw));
  } catch {
    return EMPTY_DATA;
  }
};

export const saveCommunityData = async (data) => {
  const normalized = normalizeData(data);
  await fs.writeFile(COMMUNITY_FILE, JSON.stringify(normalized, null, 2), 'utf-8');
};
