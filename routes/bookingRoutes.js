const express = require('express');
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const seats = Number(req.body.seats || 1);
    const trip = await Trip.findById(req.body.tripId);

    if (!trip) {
      const error = new Error('Trip not found');
      error.status = 404;
      throw error;
    }

    if (seats < 1 || seats > trip.availableSeats) {
      req.flash('error', 'Requested seats are not available.');
      return res.redirect(`/trips/${trip._id}`);
    }

    const booking = await Booking.create({
      user: req.session.user.id,
      trip: trip._id,
      seats,
      amount: seats * trip.price
    });

    req.flash('success', 'Trip seats reserved. Complete mock payment to confirm.');
    res.redirect(`/payments/${booking._id}`);
  } catch (error) {
    next(error);
  }
});

router.post('/:id/cancel', requireAuth, async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.session.user.id,
      status: 'confirmed'
    }).populate('trip').populate('event');

    if (!booking) {
      req.flash('error', 'Booking not found.');
      return res.redirect('/dashboard');
    }

    booking.status = 'cancelled';
    await booking.save();

    if (booking.trip) {
      booking.trip.availableSeats += booking.seats;
      await booking.trip.save();

      req.app.get('io').to(`trip:${booking.trip._id}`).emit('seatUpdate', {
        tripId: booking.trip._id.toString(),
        availableSeats: booking.trip.availableSeats
      });
    }

    if (booking.event) {
      booking.event.bookedSeats = booking.event.bookedSeats.filter(
        (seat) => !booking.selectedSeats.includes(seat)
      );
      await booking.event.save();

      req.app.get('io').to(`event:${booking.event._id}`).emit('eventSeatUpdate', {
        eventId: booking.event._id.toString(),
        bookedSeats: booking.event.bookedSeats,
        availableSeats: booking.event.availableSeats
      });
    }

    req.flash('success', 'Booking cancelled.');
    res.redirect('/dashboard');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
