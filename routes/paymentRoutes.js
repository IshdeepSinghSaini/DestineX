const express = require('express');
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const Event = require('../models/Event');
const { requireAuth } = require('../middleware/auth');
const { createPaymentLog } = require('../config/prisma');

const router = express.Router();

async function findUserBooking(bookingId, userId) {
  return Booking.findOne({ _id: bookingId, user: userId })
    .populate('trip')
    .populate('event');
}

function getBookedItem(booking) {
  if (booking.trip) {
    return {
      itemType: 'package',
      itemTitle: booking.trip.title
    };
  }

  if (booking.event) {
    return {
      itemType: 'event',
      itemTitle: booking.event.title
    };
  }

  return {
    itemType: 'unknown',
    itemTitle: 'Deleted item'
  };
}

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const booking = await findUserBooking(req.params.id, req.session.user.id);

    if (!booking) {
      req.flash('error', 'Payment booking not found.');
      return res.redirect('/dashboard');
    }

    res.render('payments/checkout', { title: 'Payment', booking });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/pay', requireAuth, async (req, res, next) => {
  try {
    const booking = await findUserBooking(req.params.id, req.session.user.id);

    if (!booking || booking.status !== 'pending') {
      req.flash('error', 'This booking cannot be paid now.');
      return res.redirect('/dashboard');
    }

    if (booking.trip) {
      const trip = await Trip.findById(booking.trip._id);
      if (!trip || booking.seats > trip.availableSeats) {
        const item = getBookedItem(booking);
        await createPaymentLog({
          mongoBookingId: booking._id.toString(),
          userId: req.session.user.id,
          itemType: item.itemType,
          itemTitle: item.itemTitle,
          amount: booking.amount,
          status: 'failed',
          method: req.body.paymentMethod || 'mock-card',
          note: 'Package seats no longer available'
        });
        req.flash('error', 'Seats are no longer available for this trip.');
        return res.redirect(`/trips/${booking.trip._id}`);
      }

      trip.availableSeats -= booking.seats;
      await trip.save();

      req.app.get('io').to(`trip:${trip._id}`).emit('seatUpdate', {
        tripId: trip._id.toString(),
        availableSeats: trip.availableSeats
      });
    }

    if (booking.event) {
      const event = await Event.findById(booking.event._id);
      const conflict = booking.selectedSeats.some((seat) => event.bookedSeats.includes(seat));

      if (conflict) {
        booking.status = 'cancelled';
        booking.paymentStatus = 'failed';
        await booking.save();
        const item = getBookedItem(booking);
        await createPaymentLog({
          mongoBookingId: booking._id.toString(),
          userId: req.session.user.id,
          itemType: item.itemType,
          itemTitle: item.itemTitle,
          amount: booking.amount,
          status: 'failed',
          method: req.body.paymentMethod || 'mock-card',
          note: 'Event seats already booked'
        });
        req.flash('error', 'Selected event seats are no longer available.');
        return res.redirect(`/events/${event._id}/book`);
      }

      event.bookedSeats = [...event.bookedSeats, ...booking.selectedSeats];
      await event.save();

      req.app.get('io').to(`event:${event._id}`).emit('eventSeatUpdate', {
        eventId: event._id.toString(),
        bookedSeats: event.bookedSeats,
        availableSeats: event.availableSeats
      });
    }

    booking.status = 'confirmed';
    booking.paymentStatus = 'paid';
    booking.paymentMethod = req.body.paymentMethod || 'mock-card';
    booking.paymentReference = `MOCK-${Date.now()}`;
    await booking.save();

    const item = getBookedItem(booking);
    await createPaymentLog({
      mongoBookingId: booking._id.toString(),
      userId: req.session.user.id,
      itemType: item.itemType,
      itemTitle: item.itemTitle,
      amount: booking.amount,
      status: 'paid',
      method: booking.paymentMethod,
      reference: booking.paymentReference,
      note: 'Mock payment completed'
    });

    req.app.get('io').emit('bookingNotification', {
      message: `${req.session.user.name} completed a booking payment.`
    });

    req.flash('success', 'Mock payment successful. Booking confirmed.');
    res.redirect('/dashboard');
  } catch (error) {
    next(error);
  }
});

router.post('/:id/fail', requireAuth, async (req, res, next) => {
  try {
    const booking = await findUserBooking(req.params.id, req.session.user.id);

    if (booking && booking.status === 'pending') {
      booking.status = 'cancelled';
      booking.paymentStatus = 'failed';
      await booking.save();

      const item = getBookedItem(booking);
      await createPaymentLog({
        mongoBookingId: booking._id.toString(),
        userId: req.session.user.id,
        itemType: item.itemType,
        itemTitle: item.itemTitle,
        amount: booking.amount,
        status: 'failed',
        method: 'mock-card',
        note: 'User simulated failed payment'
      });
    }

    req.flash('error', 'Mock payment failed. Booking was not confirmed.');
    res.redirect('/dashboard');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
