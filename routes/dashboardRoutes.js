const express = require('express');
const Booking = require('../models/Booking');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.session.user.id })
      .populate('trip')
      .populate('event')
      .sort({ createdAt: -1 });

    res.render('dashboard', { title: 'Dashboard', bookings });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
