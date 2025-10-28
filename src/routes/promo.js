const express = require('express');
const Promo = require('../models/Promo');

const router = express.Router();

router.post('/validate', async (req, res) => {
  try {
    const { code, subtotal } = req.body;
    if (!code) return res.status(400).json({ message: 'Code required' });

    const promo = await Promo.findOne({ code: code.toUpperCase() });
    if (!promo) {
      return res.status(404).json({ message: 'Invalid promo code' });
    }

    let discount = 0;
    if (promo.type === 'percent') {
      discount = subtotal * (promo.value / 100);
    } else if (promo.type === 'flat') {
      discount = Math.min(promo.value, subtotal);
    }

    res.json({
      valid: true,
      discount,
      code: promo.code,
      description: promo.description,
    });
  } catch (error) {
    console.error('Error validating promo code:', error);
    res.status(500).json({ message: 'Failed to validate promo code' });
  }
});

module.exports = router;