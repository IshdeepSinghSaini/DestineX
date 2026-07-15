require('dotenv').config();

const http = require('http');
const path = require('path');
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const requestLogger = require('./middleware/requestLogger');
const attachLocals = require('./middleware/attachLocals');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const authRoutes = require('./routes/authRoutes');
const tripRoutes = require('./routes/tripRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const adminRoutes = require('./routes/adminRoutes');
const eventRoutes = require('./routes/eventRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const seedDemoData = require('./scripts/seedDemoData');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/destinex';
const SESSION_SECRET = process.env.SESSION_SECRET || 'destinex-dev-secret';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(requestLogger);
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: MONGO_URI }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);
app.use(flash());
app.use(attachLocals);

// Make Socket.io available to route handlers through req.app.get('io').
app.set('io', io);

app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', app: 'destinex' });
});

app.use('/', tripRoutes);
app.use('/events', eventRoutes);
app.use('/auth', authRoutes);
app.use('/bookings', bookingRoutes);
app.use('/payments', paymentRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

io.on('connection', (socket) => {
  socket.on('joinTrip', (tripId) => {
    socket.join(`trip:${tripId}`);
  });

  socket.on('joinEvent', (eventId) => {
    socket.join(`event:${eventId}`);
  });
});

async function startServer() {
  await connectDB(MONGO_URI);
  await seedDemoData();

  server.listen(PORT, () => {
    console.log(`Destinex running at http://localhost:${PORT}`);
  });
}

startServer();
