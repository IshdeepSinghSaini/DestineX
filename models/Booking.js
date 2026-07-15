const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip'
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event'
    },
    seats: {
      type: Number,
      required: true,
      min: 1
    },
    selectedSeats: {
      type: [String],
      default: []
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending'
    },
    paymentMethod: {
      type: String,
      enum: ['mock-card', 'mock-upi', 'none'],
      default: 'none'
    },
    paymentReference: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
