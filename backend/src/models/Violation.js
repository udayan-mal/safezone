import mongoose from 'mongoose';

const violationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    zone: { type: mongoose.Schema.Types.ObjectId, ref: 'HazardZone' },
    type: { type: String, enum: ['distraction', 'speeding', 'other'], default: 'distraction' },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: { type: [Number], index: '2dsphere' }, // [lng, lat]
    },
    message: { type: String },
  },
  { timestamps: true }
);

violationSchema.index({ location: '2dsphere' });

const Violation = mongoose.model('Violation', violationSchema);
export default Violation;
