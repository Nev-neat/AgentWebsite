import { getCommunityData, saveCommunityData } from '../utils/communityStore.js';

const DAILY_VOTE_LIMIT = 3;

const todayKey = () => new Date().toISOString().slice(0, 10);

const getUserStore = (meta, userId) => {
  if (!meta.userDailyVotes[userId]) {
    meta.userDailyVotes[userId] = { date: todayKey(), count: 0 };
  }

  if (!meta.userIdeaVotes[userId]) {
    meta.userIdeaVotes[userId] = {};
  }

  const daily = meta.userDailyVotes[userId];
  if (daily.date !== todayKey()) {
    daily.date = todayKey();
    daily.count = 0;
  }

  return {
    daily,
    votesByIdea: meta.userIdeaVotes[userId],
  };
};

const sanitizeIdea = (idea) => ({
  id: idea.id,
  title: idea.title,
  description: idea.description,
  author: idea.author,
  votes: idea.votes,
  category: idea.category,
  createdAt: idea.createdAt,
  formUrl: idea.formUrl || '',
});

export const getIdeas = async (_req, res) => {
  const data = await getCommunityData();
  const ideas = [...data.ideas]
    .map(sanitizeIdea)
    .sort((a, b) => b.votes - a.votes || new Date(b.createdAt) - new Date(a.createdAt));

  return res.json({ ideas, dailyVoteLimit: DAILY_VOTE_LIMIT });
};

export const getVoteState = async (req, res) => {
  const userId = String(req.user.id);
  const data = await getCommunityData();
  const { daily, votesByIdea } = getUserStore(data.meta, userId);

  return res.json({
    votesByIdea,
    dailyVoteLimit: DAILY_VOTE_LIMIT,
    remainingVotes: Math.max(DAILY_VOTE_LIMIT - daily.count, 0),
  });
};

export const createIdea = async (req, res) => {
  const { title, description, category, formUrl } = req.body;

  if (!title?.trim() || !description?.trim() || !category?.trim()) {
    return res.status(400).json({ message: 'Title, description, and category are required.' });
  }

  const data = await getCommunityData();
  const authorHandle = `@${req.user.name.replace(/\s+/g, '').toLowerCase()}`;

  const idea = {
    id: Date.now(),
    title: title.trim(),
    description: description.trim(),
    author: authorHandle,
    votes: 0,
    category: category.trim(),
    createdAt: new Date().toISOString().slice(0, 10),
    formUrl: formUrl?.trim() || '',
  };

  data.ideas.unshift(idea);
  await saveCommunityData(data);

  return res.status(201).json({ idea: sanitizeIdea(idea) });
};

export const voteIdea = async (req, res) => {
  const { ideaId, voteType } = req.body;

  if (!ideaId || !['up', 'down'].includes(voteType)) {
    return res.status(400).json({ message: 'Valid ideaId and voteType are required.' });
  }

  const data = await getCommunityData();
  const idea = data.ideas.find((entry) => entry.id === Number(ideaId));

  if (!idea) {
    return res.status(404).json({ message: 'Idea not found.' });
  }

  const userId = String(req.user.id);
  const { daily, votesByIdea } = getUserStore(data.meta, userId);
  const previousVote = votesByIdea[String(idea.id)] || null;

  if (!previousVote && daily.count >= DAILY_VOTE_LIMIT) {
    return res.status(429).json({
      message: 'Daily vote limit reached for your account. Try again tomorrow.',
      remainingVotes: 0,
      votesByIdea,
      dailyVoteLimit: DAILY_VOTE_LIMIT,
    });
  }

  const score = { up: 1, down: -1 };

  if (previousVote) {
    idea.votes -= score[previousVote];
  }

  if (previousVote === voteType) {
    delete votesByIdea[String(idea.id)];
  } else {
    idea.votes += score[voteType];
    votesByIdea[String(idea.id)] = voteType;

    if (!previousVote) {
      daily.count += 1;
    }
  }

  await saveCommunityData(data);

  return res.json({
    idea: sanitizeIdea(idea),
    votesByIdea,
    dailyVoteLimit: DAILY_VOTE_LIMIT,
    remainingVotes: Math.max(DAILY_VOTE_LIMIT - daily.count, 0),
  });
};
