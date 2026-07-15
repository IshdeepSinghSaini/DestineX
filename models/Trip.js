const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    destination: {
      type: String,
      required: true,
      trim: true
    },
    country: {
      type: String,
      trim: true,
      default: 'India'
    },
    category: {
      type: String,
      trim: true,
      default: 'Cultural Tour'
    },
    description: {
      type: String,
      required: true
    },
    overview: {
      type: String,
      default: ''
    },
    durationLabel: {
      type: String,
      default: '3 Days'
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Moderate', 'Challenging'],
      default: 'Easy'
    },
    minAge: {
      type: Number,
      default: 5
    },
    image: {
      type: String,
      default: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg'
    },
    gallery: {
      type: [String],
      default: []
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    totalSeats: {
      type: Number,
      required: true,
      min: 1
    },
    availableSeats: {
      type: Number,
      required: true,
      min: 0
    },
    included: {
      type: [String],
      default: []
    },
    excluded: {
      type: [String],
      default: []
    },
    itinerary: {
      type: [
        {
          day: String,
          title: String,
          details: String
        }
      ],
      default: []
    },
    routeSummary: {
      type: String,
      default: ''
    },
    mapEmbedUrl: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trip', tripSchema);
