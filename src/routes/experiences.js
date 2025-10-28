const express = require('express');
const Experience = require('../models/Experience');
const Slot = require('../models/Slot');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const experiences = await Experience.find();
    const withPrice = experiences.map(e => ({
      _id: e._id,
      title: e.title,
      city: e.city,
      region: e.region,
      description: e.description,
      imageUrl: e.imageUrl,
      startingPrice: e.basePrice,
    }));
    res.json(withPrice);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({ error: 'Failed to fetch experiences' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findById(id);
    if (!experience) {
      return res.status(404).json({ error: 'Experience not found' });
    }

    const slots = await Slot.find({ experienceId: id });
    const slotsWithId = slots.map(slot => ({
      _id: slot._id,
      experienceId: slot.experienceId,
      date: slot.date,
      time: slot.time,
      capacity: slot.capacity,
      bookedCount: slot.bookedCount,
      price: slot.price,
    }));

    res.json({
      experience: {
        _id: experience._id,
        title: experience.title,
        city: experience.city,
        region: experience.region,
        description: experience.description,
        imageUrl: experience.imageUrl,
        basePrice: experience.basePrice,
      },
      slots: slotsWithId,
    });
  } catch (error) {
    console.error('Error fetching experience details:', error);
    res.status(500).json({ error: 'Failed to fetch experience details' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, city, region, description, basePrice, imageUrl } = req.body;
    
    if (!title || !city || !region || !description || !basePrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const experience = new Experience({
      title,
      city,
      region,
      description,
      basePrice,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop',
    });

    const savedExperience = await experience.save();
    res.status(201).json(savedExperience);
  } catch (error) {
    console.error('Error creating experience:', error);
    res.status(500).json({ error: 'Failed to create experience' });
  }
});

module.exports = router;