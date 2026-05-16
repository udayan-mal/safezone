import mongoose from 'mongoose';

const hazardZoneSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ['railway', 'road', 'school', 'hospital', 'petrol_pump', 'industrial', 'no_phone_zone', 'other'],
      default: 'other',
    },
    description: { type: String },
    // Center point (useful for radius-based checks)
    center: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: { type: [Number], index: '2dsphere' }, // [lng, lat]
    },
    // Optional polygon for precise geofences
    location: {
      type: {
        type: String,
        enum: ['Polygon'],
        default: 'Polygon',
      },
      coordinates: { type: [[[Number]]], /* GeoJSON Polygon */ },
    },
    radius: { type: Number, default: 50 }, // in meters
    riskLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    message: { type: String },
    safetyTips: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// 2dsphere indexes for geo queries
hazardZoneSchema.index({ center: '2dsphere' });
hazardZoneSchema.index({ location: '2dsphere' });

const HazardZone = mongoose.model('HazardZone', hazardZoneSchema);
export default HazardZone;
