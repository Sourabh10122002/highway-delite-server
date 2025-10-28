const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    city: { type: String, required: true },
    region: { type: String },
    description: { type: String, required: true },
    basePrice: { type: Number, required: true },
    imageUrl: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Experience', ExperienceSchema);