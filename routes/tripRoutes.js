const express = require('express');
const Trip = require('../models/Trip');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const trips = await Trip.find().sort({ startDate: 1 }).limit(3);
    res.render('home', { title: 'Destinex', trips });
  } catch (error) {
    next(error);
  }
});

router.get('/packages', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.location) {
      filter.$or = [
        { destination: new RegExp(req.query.location, 'i') },
        { country: new RegExp(req.query.location, 'i') }
      ];
    }

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.maxPrice) {
      filter.price = { $lte: Number(req.query.maxPrice) };
    }

    const packages = await Trip.find(filter).sort({ startDate: 1 });
    const categories = await Trip.distinct('category');

    res.render('packages/index', {
      title: 'Travel Packages',
      packages,
      categories,
      filters: req.query
    });
  } catch (error) {
    next(error);
  }
});

router.get('/packages/:id', async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      const error = new Error('Trip not found');
      error.status = 404;
      throw error;
    }

    res.render('packages/show', { title: trip.title, trip });
  } catch (error) {
    next(error);
  }
});

router.get('/trips/:id', (req, res) => {
  res.redirect(`/packages/${req.params.id}`);
});

module.exports = router;
