const mongoose = require('mongoose');

const SlotSchema = new mongoose.Schema(
  {
    experienceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Experience', required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    capacity: { type: Number, required: true },
    bookedCount: { type: Number, default: 0 },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

SlotSchema.index({ experienceId: 1, date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model('Slot', SlotSchema);