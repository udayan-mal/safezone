import express from 'express';
import { getMyScore, incrementScore, getUserScore } from '../controllers/scoreController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/my', protect, getMyScore);
router.post('/increment', protect, incrementScore);
router.get('/:userId', protect, admin, getUserScore);

export default router;
