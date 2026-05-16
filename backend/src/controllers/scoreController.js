import asyncHandler from 'express-async-handler';
import Score from '../models/Score.js';

// @desc Get my score
// @route GET /api/score/my
// @access Private
export const getMyScore = asyncHandler(async (req, res) => {
  let score = await Score.findOne({ user: req.user._id });
  if (!score) {
    score = await Score.create({ user: req.user._id, score: 0, streak: 0 });
  }
  res.json(score);
});

// @desc Increment score (award points for safe trip) and update streak
// @route POST /api/score/increment
// @access Private
export const incrementScore = asyncHandler(async (req, res) => {
  const { points = 1 } = req.body;
  let score = await Score.findOne({ user: req.user._id });
  const now = new Date();
  if (!score) {
    score = await Score.create({ user: req.user._id, score: points, streak: 1, lastSafeAt: now });
    return res.json(score);
  }

  // If lastSafeAt was yesterday or before, increment streak; if same day, keep streak
  const last = score.lastSafeAt;
  if (!last) {
    score.streak = 1;
  } else {
    const lastDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.floor((today - lastDay) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) score.streak = score.streak + 1;
    else if (diffDays === 0) score.streak = score.streak; // same day
    else score.streak = 1; // reset
  }

  score.score = (score.score || 0) + parseInt(points, 10);
  score.lastSafeAt = now;
  await score.save();
  res.json(score);
});

// @desc Admin: get user score
// @route GET /api/score/:userId
// @access Admin
export const getUserScore = asyncHandler(async (req, res) => {
  const score = await Score.findOne({ user: req.params.userId });
  if (!score) {
    res.status(404);
    throw new Error('Score not found');
  }
  res.json(score);
});
