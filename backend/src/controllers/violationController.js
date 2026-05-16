import asyncHandler from 'express-async-handler';
import Violation from '../models/Violation.js';
import { getIO } from '../services/socketService.js';

// @desc Create violation and broadcast via socket
// @route POST /api/violations
// @access Private
export const createViolation = asyncHandler(async (req, res) => {
  const { zoneId, type = 'distraction', lng, lat, message } = req.body;
  const violation = await Violation.create({
    user: req.user ? req.user._id : null,
    zone: zoneId,
    type,
    location: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
    message,
  });

  // Broadcast
  try {
    const io = getIO();
    io.emit('violation', { violation });
  } catch (err) {
    console.warn('Socket emit failed:', err.message);
  }

  res.status(201).json(violation);
});

// @desc Get violations (admin)
// @route GET /api/violations
// @access Admin
export const getViolations = asyncHandler(async (req, res) => {
  const violations = await Violation.find().populate('user', 'name email').populate('zone');
  res.json(violations);
});

// @desc Get my violations
// @route GET /api/violations/my
// @access Private
export const getMyViolations = asyncHandler(async (req, res) => {
  const violations = await Violation.find({ user: req.user._id }).populate('zone');
  res.json(violations);
});
