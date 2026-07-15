const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    time: {
      type: String,
      required: true
    },
    venue: {
      type: String,
      required: true,
      trim: true
    },
    city: {
      type: String,
      trim: true,
      default: ''
    },
    category: {
      type: String,
      enum: ['Concert', 'Stand-up', 'Sports', 'Festival', 'Tournament', 'Community', 'Workshop'],
      default: 'Community'
    },
    image: {
      type: String,
      default: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg'
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      default: 250
    },
    totalSeats: {
      type: Number,
      required: true,
      min: 1
    },
    bookedSeats: {
      type: [String],
      default: []
    },
    source: {
      type: String,
      enum: ['platform', 'community'],
      default: 'community'
    },
    approvalStatus: {
      type: String,
      enum: ['approved', 'pending', 'rejected'],
      default: 'pending'
    },
    organizerName: {
      type: String,
      trim: true,
      default: ''
    },
    organizerEmail: {
      type: String,
      trim: true,
      default: ''
    },
    organizerPhone: {
      type: String,
      trim: true,
      default: ''
    },
    organizerCity: {
      type: String,
      trim: true,
      default: ''
    },
    organizerNote: {
      type: String,
      default: ''
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

eventSchema.virtual('availableSeats').get(function getAvailableSeats() {
  return this.totalSeats - this.bookedSeats.length;
});

eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);
