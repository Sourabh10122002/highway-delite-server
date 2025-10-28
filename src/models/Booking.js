const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    experienceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Experience', required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    qty: { type: Number, required: true },
    subtotal: { type: Number, required: true },
    taxes: { type: Number, required: true },
    total: { type: Number, required: true },
    promoCode: { type: String },
    refId: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);