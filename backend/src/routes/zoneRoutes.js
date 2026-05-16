import express from 'express';
import {
  createZone,
  getZones,
  getZone,
  updateZone,
  deleteZone,
  getNearbyZones,
  checkPointInZones,
} from '../controllers/zoneController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getZones).post(protect, admin, createZone);
router.route('/nearby').get(getNearbyZones);
router.route('/check').post(checkPointInZones);
router.route('/:id').get(getZone).put(protect, admin, updateZone).delete(protect, admin, deleteZone);

export default router;
