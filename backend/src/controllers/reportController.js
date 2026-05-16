import asyncHandler from 'express-async-handler';
import Report from '../models/Report.js';

// @desc Create report
// @route POST /api/reports
// @access Private
export const createReport = asyncHandler(async (req, res) => {
  const { type, description, latitude, longitude } = req.body;
  const report = await Report.create({
    user: req.user ? req.user._id : null,
    type,
    description,
    latitude,
    longitude,
  });
  res.status(201).json(report);
});

// @desc Get all reports (admin)
// @route GET /api/reports
// @access Admin
export const getReports = asyncHandler(async (req, res) => {
  const reports = await Report.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(reports);
});

// @desc Get my reports
// @route GET /api/reports/my-reports
// @access Private
export const getMyReports = asyncHandler(async (req, res) => {
  const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(reports);
});

// @desc Update report status
// @route PUT /api/reports/:id/status
// @access Admin
export const updateReportStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const report = await Report.findById(req.params.id);
  if (!report) {
    res.status(404);
    throw new Error('Report not found');
  }
  report.status = status || report.status;
  await report.save();
  res.json(report);
});
