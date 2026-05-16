import mongoose from 'mongoose';

const scoreSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
    score: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastSafeAt: { type: Date },
  },
  { timestamps: true }
);

const Score = mongoose.model('Score', scoreSchema);
export default Score;
