import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, enum: ['unsafe_usage', 'new_zone_suggestion', 'wrong_zone_data', 'other'], default: 'unsafe_usage' },
    description: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    status: { type: String, enum: ['pending', 'reviewed', 'resolved'], default: 'pending' },
  },
  { timestamps: true }
);

const Report = mongoose.model('Report', reportSchema);
export default Report;
