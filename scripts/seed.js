require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');
const Trip = require('../models/Trip');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const seedDemoData = require('./seedDemoData');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/destinex';

async function seed() {
  await mongoose.connect(MONGO_URI);

  await Booking.deleteMany({});
  await Trip.deleteMany({});
  await Event.deleteMany({});
  await User.deleteMany({});

  await seedDemoData();

  console.log('Database reset and seeded');
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
