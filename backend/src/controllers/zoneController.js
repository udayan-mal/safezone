import asyncHandler from 'express-async-handler';
import HazardZone from '../models/HazardZone.js';

// @desc Create a new hazard zone
// @route POST /api/zones
// @access Admin
export const createZone = asyncHandler(async (req, res) => {
  const data = req.body;
  const zone = await HazardZone.create(data);
  res.status(201).json(zone);
});

// @desc Get all zones
// @route GET /api/zones
// @access Public
export const getZones = asyncHandler(async (req, res) => {
  const zones = await HazardZone.find();
  res.json(zones);
});

// @desc Get single zone
// @route GET /api/zones/:id
// @access Public
export const getZone = asyncHandler(async (req, res) => {
  const zone = await HazardZone.findById(req.params.id);
  if (!zone) {
    res.status(404);
    throw new Error('Zone not found');
  }
  res.json(zone);
});

// @desc Update zone
// @route PUT /api/zones/:id
// @access Admin
export const updateZone = asyncHandler(async (req, res) => {
  const zone = await HazardZone.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!zone) {
    res.status(404);
    throw new Error('Zone not found');
  }
  res.json(zone);
});

// @desc Delete zone
// @route DELETE /api/zones/:id
// @access Admin
export const deleteZone = asyncHandler(async (req, res) => {
  const zone = await HazardZone.findById(req.params.id);
  if (!zone) {
    res.status(404);
    throw new Error('Zone not found');
  }
  await zone.remove();
  res.json({ message: 'Zone removed' });
});

// @desc Get nearby zones using lat/lng and distance (meters)
// @route GET /api/zones/nearby?lat=..&lng=..&distance=2000
// @access Public
export const getNearbyZones = asyncHandler(async (req, res) => {
  const { lat, lng, distance = 2000 } = req.query;
  if (!lat || !lng) {
    res.status(400);
    throw new Error('lat and lng query params required');
  }
  const meters = parseInt(distance, 10);
  // Use $near on center point
  const zones = await HazardZone.find({
    center: {
      $near: {
        $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
        $maxDistance: meters,
      },
    },
    isActive: true,
  });
  res.json(zones);
});

// @desc Check point-in-polygon using $geoIntersects for a given coordinate
// @route POST /api/zones/check
// @access Public
export const checkPointInZones = asyncHandler(async (req, res) => {
  const { lat, lng } = req.body;
  if (!lat || !lng) {
    res.status(400);
    throw new Error('lat and lng required');
  }
  const point = {
    type: 'Point',
    coordinates: [parseFloat(lng), parseFloat(lat)],
  };
  // Find polygons that intersect the point
  const polygonZones = await HazardZone.find({
    location: {
      $geoIntersects: { $geometry: point },
    },
    isActive: true,
  });
  // Also check circle-by-center+radius
  const nearZones = await HazardZone.find({
    center: {
      $near: {
        $geometry: point,
        $maxDistance: 0, // 0 ensures center exists; we'll compute distances client-side
      },
    },
    isActive: true,
  });

  res.json({ polygonZones, nearZones });
});
