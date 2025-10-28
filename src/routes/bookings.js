const express = require('express');
const crypto = require('crypto');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { slotId, experienceId, qty, name, email, subtotal, taxes, total, promoCode } = req.body;
    
    if (!slotId || !experienceId || !qty || !name || !email || subtotal === undefined || taxes === undefined || total === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const slot = await Slot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    if (slot.bookedCount + qty > slot.capacity) {
      return res.status(400).json({ message: 'Not enough capacity' });
    }

    // Validate that the original price calculation is reasonable
    const originalSubtotal = slot.price * qty;
    if (subtotal > originalSubtotal) {
      return res.status(400).json({ message: 'Invalid subtotal amount' });
    }

    const refId = crypto.randomBytes(6).toString('hex');

    const booking = new Booking({
      refId,
      slotId,
      experienceId,
      qty,
      name,
      email,
      subtotal,
      taxes,
      total,
      promoCode: promoCode || undefined,
    });

    await booking.save();

    slot.bookedCount += qty;
    await slot.save();

    res.status(201).json({
      refId,
      subtotal,
      taxes,
      total,
      promoCode,
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ message: 'Failed to create booking' });
  }
});

module.exports = router;