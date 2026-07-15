const express = require('express');
const Trip = require('../models/Trip');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const { requireAdmin } = require('../middleware/auth');
const { listPaymentLogs, deletePaymentLog } = require('../config/prisma');

const router = express.Router();

router.use(requireAdmin);

router.get('/', async (req, res, next) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });
    const events = await Event.find().sort({ createdAt: -1 });
    const recentBookings = await Booking.find()
      .populate('user')
      .populate('trip')
      .populate('event')
      .sort({ createdAt: -1 })
      .limit(10);

    res.render('admin/index', { title: 'Admin', trips, events, recentBookings });
  } catch (error) {
    next(error);
  }
});

router.get('/trips/new', (req, res) => {
  res.render('admin/trip-form', { title: 'Add Trip', trip: null, action: '/admin/trips' });
});

router.get('/payment-logs', async (req, res, next) => {
  try {
    const paymentLogs = await listPaymentLogs();
    res.render('admin/payment-logs', { title: 'Payment Logs', paymentLogs });
  } catch (error) {
    next(error);
  }
});

router.delete('/payment-logs/:id', async (req, res, next) => {
  try {
    await deletePaymentLog(req.params.id);
    req.flash('success', 'Payment log deleted from PostgreSQL.');
    res.redirect('/admin/payment-logs');
  } catch (error) {
    next(error);
  }
});

router.post('/trips', async (req, res, next) => {
  try {
    await Trip.create({
      ...req.body,
      totalSeats: Number(req.body.totalSeats),
      availableSeats: Number(req.body.totalSeats),
      price: Number(req.body.price)
    });

    req.flash('success', 'Trip added.');
    res.redirect('/admin');
  } catch (error) {
    next(error);
  }
});

router.get('/trips/:id/edit', async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    res.render('admin/trip-form', {
      title: 'Edit Trip',
      trip,
      action: `/admin/trips/${trip._id}?_method=PUT`
    });
  } catch (error) {
    next(error);
  }
});

router.put('/trips/:id', async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    const newTotalSeats = Number(req.body.totalSeats);
    const bookedSeats = trip.totalSeats - trip.availableSeats;

    trip.title = req.body.title;
    trip.destination = req.body.destination;
    trip.description = req.body.description;
    trip.startDate = req.body.startDate;
    trip.endDate = req.body.endDate;
    trip.price = Number(req.body.price);
    trip.totalSeats = newTotalSeats;
    trip.availableSeats = Math.max(newTotalSeats - bookedSeats, 0);
    await trip.save();

    req.flash('success', 'Trip updated.');
    res.redirect('/admin');
  } catch (error) {
    next(error);
  }
});

router.delete('/trips/:id', async (req, res, next) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);
    await Booking.deleteMany({ trip: req.params.id });
    req.flash('success', 'Trip deleted.');
    res.redirect('/admin');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
