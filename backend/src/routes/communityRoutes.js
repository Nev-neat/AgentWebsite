import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createIdea, getIdeas, getVoteState, voteIdea } from '../controllers/communityController.js';

const router = Router();

router.get('/ideas', getIdeas);
router.get('/vote-state', authMiddleware, getVoteState);
router.post('/ideas', authMiddleware, createIdea);
router.post('/vote', authMiddleware, voteIdea);

export default router;
