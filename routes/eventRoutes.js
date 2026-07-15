const express = require('express');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function canManageEvent(user, event) {
  return user && (user.role === 'admin' || event.createdBy?.toString() === user.id);
}

router.get('/', async (req, res, next) => {
  try {
    const filter = req.session.user?.role === 'admin'
      ? {}
      : {
          $or: [
            { approvalStatus: 'approved' },
            { createdBy: req.session.user?.id }
          ]
        };

    if (req.query.search) {
      const searchFilter = [
        { title: new RegExp(req.query.search, 'i') },
        { venue: new RegExp(req.query.search, 'i') },
        { city: new RegExp(req.query.search, 'i') },
        { category: new RegExp(req.query.search, 'i') }
      ];
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchFilter }];
        delete filter.$or;
      } else {
        filter.$or = searchFilter;
      }
    }

    const events = await Event.find(filter).sort({ date: 1 });
    res.render('events/index', { title: 'Events', events, search: req.query.search || '' });
  } catch (error) {
    next(error);
  }
});

router.get('/new', requireAuth, (req, res) => {
  res.render('events/form', { title: 'Create Event', event: null, action: '/events' });
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    await Event.create({
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      venue: req.body.venue,
      city: req.body.city,
      category: req.body.category || 'Community',
      image: req.body.image || undefined,
      price: Number(req.body.price || 0),
      totalSeats: Number(req.body.totalSeats),
      source: req.session.user.role === 'admin' ? 'platform' : 'community',
      approvalStatus: req.session.user.role === 'admin' ? 'approved' : 'pending',
      organizerName: req.body.organizerName,
      organizerEmail: req.body.organizerEmail,
      organizerPhone: req.body.organizerPhone,
      organizerCity: req.body.organizerCity,
      organizerNote: req.body.organizerNote,
      createdBy: req.session.user.id
    });

    req.flash('success', req.session.user.role === 'admin'
      ? 'Platform event created.'
      : 'Event submitted. Admin approval is required before it becomes public and bookable.');
    res.redirect('/events');
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      const error = new Error('Event not found');
      error.status = 404;
      throw error;
    }

    res.render('events/show', {
      title: event.title,
      event,
      canManage: canManageEvent(req.session.user, event)
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id/edit', requireAuth, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event || !canManageEvent(req.session.user, event)) {
      req.flash('error', 'You cannot edit this event.');
      return res.redirect('/events');
    }

    res.render('events/form', {
      title: 'Edit Event',
      event,
      action: `/events/${event._id}?_method=PUT`
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event || !canManageEvent(req.session.user, event)) {
      req.flash('error', 'You cannot update this event.');
      return res.redirect('/events');
    }

    const bookedCount = event.bookedSeats.length;
    const newTotalSeats = Number(req.body.totalSeats);

    event.title = req.body.title;
    event.description = req.body.description;
    event.date = req.body.date;
    event.time = req.body.time;
    event.venue = req.body.venue;
    event.city = req.body.city;
    event.category = req.body.category || event.category;
    event.image = req.body.image || event.image;
    event.price = Number(req.body.price || 0);
    event.totalSeats = Math.max(newTotalSeats, bookedCount);
    event.organizerName = req.body.organizerName;
    event.organizerEmail = req.body.organizerEmail;
    event.organizerPhone = req.body.organizerPhone;
    event.organizerCity = req.body.organizerCity;
    event.organizerNote = req.body.organizerNote;
    await event.save();

    req.flash('success', 'Event updated.');
    res.redirect(`/events/${event._id}`);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event || !canManageEvent(req.session.user, event)) {
      req.flash('error', 'You cannot delete this event.');
      return res.redirect('/events');
    }

    await Booking.deleteMany({ event: event._id });
    await event.deleteOne();

    req.flash('success', 'Event deleted.');
    res.redirect('/events');
  } catch (error) {
    next(error);
  }
});

router.get('/:id/book', requireAuth, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event || event.approvalStatus !== 'approved') {
      req.flash('error', 'Event not found.');
      return res.redirect('/events');
    }

    res.render('events/book', { title: 'Book Event', event });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/book', requireAuth, async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    const selectedSeats = Array.isArray(req.body.seats)
      ? req.body.seats
      : [req.body.seats].filter(Boolean);

    if (!event || event.approvalStatus !== 'approved' || selectedSeats.length === 0) {
      req.flash('error', 'Please select at least one available seat.');
      return res.redirect(`/events/${req.params.id}/book`);
    }

    const alreadyBooked = selectedSeats.some((seat) => event.bookedSeats.includes(seat));
    if (alreadyBooked) {
      req.flash('error', 'One or more selected seats were already booked.');
      return res.redirect(`/events/${event._id}/book`);
    }

    const booking = await Booking.create({
      user: req.session.user.id,
      event: event._id,
      seats: selectedSeats.length,
      selectedSeats,
      amount: selectedSeats.length * event.price
    });

    req.flash('success', 'Seats reserved. Complete mock payment to confirm.');
    res.redirect(`/payments/${booking._id}`);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
