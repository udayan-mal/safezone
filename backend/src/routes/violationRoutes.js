import express from 'express';
import { createViolation, getViolations, getMyViolations } from '../controllers/violationController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createViolation);
router.get('/', protect, admin, getViolations);
router.get('/my', protect, getMyViolations);

export default router;
