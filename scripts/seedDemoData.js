const bcrypt = require('bcrypt');
const User = require('../models/User');
const Trip = require('../models/Trip');
const Event = require('../models/Event');

const packageSeeds = [
  {
    title: 'Kashmir Valley Alpine Circuit',
    destination: 'Srinagar, Gulmarg and Pahalgam',
    country: 'India',
    category: 'Mountain Escape',
    description: 'A scenic Kashmir tour covering Dal Lake, Gulmarg meadows, pine valleys, old Srinagar, and relaxed mountain stays.',
    overview: 'This package is designed for travelers who want a beautiful but comfortable Himalayan experience. The tour balances postcard landscapes with local markets, gondola views, short walks, Kashmiri cuisine, and peaceful time around Dal Lake.',
    durationLabel: '6 Days',
    difficulty: 'Easy',
    minAge: 5,
    image: 'https://images.pexels.com/photos/5205097/pexels-photo-5205097.jpeg',
    gallery: [
      'https://images.pexels.com/photos/5205097/pexels-photo-5205097.jpeg',
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg',
      'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg'
    ],
    startDate: new Date('2026-06-12'),
    endDate: new Date('2026-06-17'),
    price: 620,
    totalSeats: 24,
    availableSeats: 24,
    included: ['Hotel accommodation', 'Daily breakfast and dinner', 'Local transfers', 'Guided Srinagar heritage walk', 'Gulmarg day excursion'],
    excluded: ['Flight tickets', 'Personal shopping', 'Adventure activity fees', 'Travel insurance'],
    routeSummary: 'Srinagar arrival - Dal Lake - Gulmarg - Pahalgam - Old Srinagar - Departure.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Srinagar%20Gulmarg%20Pahalgam&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Srinagar', details: 'Airport pickup, check-in, Dal Lake shikara ride, and evening briefing.' },
      { day: 'Day 2', title: 'Srinagar Gardens and Old City', details: 'Visit Mughal gardens, local markets, old lanes, and traditional food spots.' },
      { day: 'Day 3', title: 'Gulmarg Meadows', details: 'Full-day trip to Gulmarg with optional gondola ride and meadow walks.' },
      { day: 'Day 4', title: 'Pahalgam Valley', details: 'Drive through saffron fields and spend the day around Lidder River valleys.' },
      { day: 'Day 5', title: 'Local Culture Day', details: 'Kashmiri craft visit, cafe time, and flexible exploration.' },
      { day: 'Day 6', title: 'Departure', details: 'Breakfast and transfer to airport.' }
    ]
  },
  {
    title: 'Rajasthan Forts and Desert Trail',
    destination: 'Jaipur, Jodhpur and Jaisalmer',
    country: 'India',
    category: 'Heritage Tour',
    description: 'A royal desert route through forts, blue lanes, golden sandstone havelis, folk music, and Thar desert camping.',
    overview: 'This tour presents Rajasthan through architecture, food, crafts, desert culture, and guided storytelling. It is ideal for first-time visitors who want history without rushing through the region.',
    durationLabel: '8 Days',
    difficulty: 'Easy',
    minAge: 6,
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      'https://images.pexels.com/photos/784879/pexels-photo-784879.jpeg',
      'https://images.pexels.com/photos/3889927/pexels-photo-3889927.jpeg'
    ],
    startDate: new Date('2026-07-04'),
    endDate: new Date('2026-07-11'),
    price: 710,
    totalSeats: 28,
    availableSeats: 28,
    included: ['Heritage hotel stays', 'Breakfast', 'Intercity road transfers', 'Fort entry tickets', 'Desert camp dinner'],
    excluded: ['Flights', 'Camera fees', 'Lunches', 'Personal expenses'],
    routeSummary: 'Jaipur - Pushkar stop - Jodhpur - Jaisalmer - Thar desert camp.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Jaipur%20Jodhpur%20Jaisalmer&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Jaipur Arrival', details: 'Check-in, Hawa Mahal photo stop, and evening market walk.' },
      { day: 'Day 2', title: 'Amber Fort and City Palace', details: 'Guided fort visit, palace museum, and local food trail.' },
      { day: 'Day 3', title: 'Drive to Jodhpur', details: 'Scenic road transfer with optional Pushkar cafe stop.' },
      { day: 'Day 4', title: 'Mehrangarh and Blue City', details: 'Explore Mehrangarh Fort and walk through old blue lanes.' },
      { day: 'Day 5', title: 'Jaisalmer Transfer', details: 'Drive to the golden city and visit Gadisar Lake.' },
      { day: 'Day 6', title: 'Havelis and Fort Life', details: 'Guided Jaisalmer Fort walk and haveli visits.' },
      { day: 'Day 7', title: 'Thar Desert Camp', details: 'Desert sunset, folk performance, dinner, and overnight camp.' },
      { day: 'Day 8', title: 'Departure', details: 'Breakfast and drop-off.' }
    ]
  },
  {
    title: 'Kerala Backwaters and Spice Coast',
    destination: 'Kochi, Munnar and Alleppey',
    country: 'India',
    category: 'Eco-tourism',
    description: 'A slow Kerala journey through Fort Kochi, tea estates, spice gardens, backwaters, and coastal food experiences.',
    overview: 'This package is built for relaxed travelers. It combines nature, tea country, houseboat cruising, coastal neighborhoods, and regional cuisine without heavy physical activity.',
    durationLabel: '7 Days',
    difficulty: 'Easy',
    minAge: 4,
    image: 'https://images.pexels.com/photos/2161449/pexels-photo-2161449.jpeg',
    gallery: [
      'https://images.pexels.com/photos/2161449/pexels-photo-2161449.jpeg',
      'https://images.pexels.com/photos/356844/pexels-photo-356844.jpeg',
      'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg'
    ],
    startDate: new Date('2026-08-08'),
    endDate: new Date('2026-08-14'),
    price: 680,
    totalSeats: 20,
    availableSeats: 20,
    included: ['Boutique stays', 'Houseboat cruise', 'Breakfast and one houseboat meal', 'Spice garden visit', 'Local transfers'],
    excluded: ['Flights', 'Ayurveda treatments', 'Lunches except houseboat meal', 'Personal expenses'],
    routeSummary: 'Kochi heritage quarter - Munnar tea hills - Alleppey backwaters - Kochi departure.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Kochi%20Munnar%20Alleppey&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Fort Kochi Arrival', details: 'Check-in, Chinese fishing nets, and colonial quarter walk.' },
      { day: 'Day 2', title: 'Kochi Culture', details: 'Synagogue area, art cafes, spice market, and Kathakali option.' },
      { day: 'Day 3', title: 'Munnar Transfer', details: 'Drive into tea hills with waterfall stops.' },
      { day: 'Day 4', title: 'Tea and Spice Day', details: 'Tea estate viewpoints and spice garden visit.' },
      { day: 'Day 5', title: 'Backwater Stay', details: 'Travel to Alleppey and board a houseboat.' },
      { day: 'Day 6', title: 'Village Backwaters', details: 'Canoe route, village walk, and coastal dinner.' },
      { day: 'Day 7', title: 'Departure', details: 'Return to Kochi for departure.' }
    ]
  },
  {
    title: 'Ladakh High Pass Adventure',
    destination: 'Leh, Nubra and Pangong',
    country: 'India',
    category: 'Adventure Travel',
    description: 'A high-altitude Ladakh package with monasteries, cold desert valleys, Pangong Lake, and dramatic Himalayan passes.',
    overview: 'This is a carefully paced adventure package with acclimatization time. It is not extreme trekking, but it does involve altitude, long drives, and cold desert conditions.',
    durationLabel: '7 Days',
    difficulty: 'Moderate',
    minAge: 12,
    image: 'https://images.pexels.com/photos/5205089/pexels-photo-5205089.jpeg',
    gallery: [
      'https://images.pexels.com/photos/5205089/pexels-photo-5205089.jpeg',
      'https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg',
      'https://images.pexels.com/photos/3560020/pexels-photo-3560020.jpeg'
    ],
    startDate: new Date('2026-09-03'),
    endDate: new Date('2026-09-09'),
    price: 890,
    totalSeats: 18,
    availableSeats: 18,
    included: ['Hotel and camp stays', 'Breakfast and dinner', 'Inner line permits', 'SUV transfers', 'Local coordinator'],
    excluded: ['Flights', 'Oxygen cylinder rental unless required', 'Personal gear', 'Lunches'],
    routeSummary: 'Leh acclimatization - Sham Valley - Khardung La - Nubra - Pangong - Leh.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Leh%20Nubra%20Pangong&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Arrive and Acclimatize', details: 'Rest day in Leh with light evening market walk.' },
      { day: 'Day 2', title: 'Monastery Circuit', details: 'Visit Hemis, Thiksey, Shey, and Shanti Stupa.' },
      { day: 'Day 3', title: 'Sham Valley', details: 'Explore Magnetic Hill, Sangam, and local villages.' },
      { day: 'Day 4', title: 'Nubra via Khardung La', details: 'Cross a high mountain pass and reach Nubra Valley.' },
      { day: 'Day 5', title: 'Nubra to Pangong', details: 'Drive to Pangong Lake and stay near the lakeside.' },
      { day: 'Day 6', title: 'Return to Leh', details: 'Scenic return drive through Chang La.' },
      { day: 'Day 7', title: 'Departure', details: 'Airport transfer.' }
    ]
  },
  {
    title: 'Nepal Kathmandu and Pokhara Discovery',
    destination: 'Kathmandu and Pokhara',
    country: 'Nepal',
    category: 'Cultural Tour',
    description: 'A Nepal introduction with temples, old squares, lake views, mountain sunrise points, and gentle adventure options.',
    overview: 'This package is built for travelers who want Nepal without committing to a long trek. It combines culture, scenic drives, lakeside cafes, sunrise viewpoints, and optional adventure activities.',
    durationLabel: '6 Days',
    difficulty: 'Easy',
    minAge: 6,
    image: 'https://images.pexels.com/photos/1549326/pexels-photo-1549326.jpeg',
    gallery: [
      'https://images.pexels.com/photos/1549326/pexels-photo-1549326.jpeg',
      'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg',
      'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg'
    ],
    startDate: new Date('2026-10-10'),
    endDate: new Date('2026-10-15'),
    price: 760,
    totalSeats: 22,
    availableSeats: 22,
    included: ['Hotels', 'Breakfast', 'Kathmandu guided tour', 'Pokhara transfers', 'Sunrise viewpoint visit'],
    excluded: ['International flights', 'Visa fee', 'Adventure activities', 'Lunch and dinner'],
    routeSummary: 'Kathmandu heritage sites - Pokhara lakeside - Sarangkot sunrise - Kathmandu.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Kathmandu%20Pokhara&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Kathmandu Arrival', details: 'Airport pickup and Thamel orientation walk.' },
      { day: 'Day 2', title: 'Heritage Valley', details: 'Visit Durbar Square, Boudhanath, and Pashupatinath.' },
      { day: 'Day 3', title: 'Drive to Pokhara', details: 'Scenic drive and lakeside evening.' },
      { day: 'Day 4', title: 'Sarangkot and Pokhara', details: 'Sunrise viewpoint, caves, waterfall, and lake time.' },
      { day: 'Day 5', title: 'Free Adventure Day', details: 'Optional paragliding, boating, or cafe exploration.' },
      { day: 'Day 6', title: 'Departure', details: 'Return transfer and departure.' }
    ]
  },
  {
    title: 'Bhutan Peaceful Valleys',
    destination: 'Paro, Thimphu and Punakha',
    country: 'Bhutan',
    category: 'Mindful Travel',
    description: 'A calm Bhutan route through monasteries, dzongs, river valleys, village viewpoints, and the Tiger Nest trail.',
    overview: 'This package focuses on quiet travel, culture, architecture, clean mountain air, and guided visits. The Tiger Nest hike is the physical highlight but can be paced gently.',
    durationLabel: '7 Days',
    difficulty: 'Moderate',
    minAge: 10,
    image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
    gallery: [
      'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
      'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg',
      'https://images.pexels.com/photos/1834399/pexels-photo-1834399.jpeg'
    ],
    startDate: new Date('2026-11-05'),
    endDate: new Date('2026-11-11'),
    price: 1100,
    totalSeats: 16,
    availableSeats: 16,
    included: ['Hotels', 'Meals as per Bhutan tour rules', 'Licensed guide', 'Permits', 'Private transfers'],
    excluded: ['International flights', 'Personal shopping', 'Tips', 'Travel insurance'],
    routeSummary: 'Paro - Thimphu - Punakha - Paro with Tiger Nest hike.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Paro%20Thimphu%20Punakha&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Paro Arrival', details: 'Airport pickup and gentle town visit.' },
      { day: 'Day 2', title: 'Thimphu Culture', details: 'Visit Buddha Dordenma, memorial chorten, and local crafts.' },
      { day: 'Day 3', title: 'Dochula to Punakha', details: 'Cross Dochula Pass and visit Punakha Dzong.' },
      { day: 'Day 4', title: 'Punakha Valley', details: 'Village walk, suspension bridge, and riverside time.' },
      { day: 'Day 5', title: 'Return to Paro', details: 'Drive back with scenic stops.' },
      { day: 'Day 6', title: 'Tiger Nest', details: 'Guided hike to Taktsang Monastery.' },
      { day: 'Day 7', title: 'Departure', details: 'Breakfast and airport transfer.' }
    ]
  },
  {
    title: 'Sri Lanka Tea Hills and Southern Coast',
    destination: 'Kandy, Ella and Galle',
    country: 'Sri Lanka',
    category: 'Scenic Rail',
    description: 'A Sri Lanka route with temple culture, tea country, the Ella train, beaches, Galle Fort, and coastal cafes.',
    overview: 'This package brings together Sri Lanka’s best-loved travel rhythm: heritage, rail scenery, tea estates, mountain towns, and a relaxed southern coast finish.',
    durationLabel: '8 Days',
    difficulty: 'Easy',
    minAge: 6,
    image: 'https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg',
    gallery: [
      'https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg',
      'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg',
      'https://images.pexels.com/photos/1650826/pexels-photo-1650826.jpeg'
    ],
    startDate: new Date('2026-12-03'),
    endDate: new Date('2026-12-10'),
    price: 840,
    totalSeats: 20,
    availableSeats: 20,
    included: ['Hotels', 'Breakfast', 'Scenic train ticket', 'Private transfers', 'Galle Fort walk'],
    excluded: ['Flights', 'Visa fee', 'Surf lessons', 'Lunch and dinner'],
    routeSummary: 'Colombo arrival - Kandy - Ella train - southern coast - Galle - Colombo.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Kandy%20Ella%20Galle&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Colombo to Kandy', details: 'Arrival pickup and transfer to Kandy.' },
      { day: 'Day 2', title: 'Kandy Heritage', details: 'Temple of the Tooth, lake walk, and cultural show option.' },
      { day: 'Day 3', title: 'Train to Ella', details: 'Scenic rail journey through tea hills.' },
      { day: 'Day 4', title: 'Ella Viewpoints', details: 'Nine Arch Bridge, Little Adam’s Peak, and tea estate visit.' },
      { day: 'Day 5', title: 'South Coast', details: 'Drive to coastal stay with beach evening.' },
      { day: 'Day 6', title: 'Galle Fort', details: 'Guided fort walk and cafe exploration.' },
      { day: 'Day 7', title: 'Coastal Free Day', details: 'Relaxed beach day or optional surf lesson.' },
      { day: 'Day 8', title: 'Departure', details: 'Transfer to Colombo airport.' }
    ]
  },
  {
    title: 'Meghalaya Living Roots and Clouds',
    destination: 'Shillong, Cherrapunji and Dawki',
    country: 'India',
    category: 'Nature Escape',
    description: 'A Northeast India package with waterfalls, living root bridges, misty cliffs, village trails, and crystal-clear river views.',
    overview: 'This tour is for nature lovers who want a fresh, green, and photogenic route. It includes short hikes, local village stays, waterfalls, caves, and time around the Umngot River.',
    durationLabel: '5 Days',
    difficulty: 'Moderate',
    minAge: 10,
    image: 'https://images.pexels.com/photos/975771/pexels-photo-975771.jpeg',
    gallery: [
      'https://images.pexels.com/photos/975771/pexels-photo-975771.jpeg',
      'https://images.pexels.com/photos/1450082/pexels-photo-1450082.jpeg',
      'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg'
    ],
    startDate: new Date('2026-09-18'),
    endDate: new Date('2026-09-22'),
    price: 540,
    totalSeats: 18,
    availableSeats: 18,
    included: ['Homestay and hotel stays', 'Breakfast and dinner', 'Local vehicle', 'Guided village trail', 'Boating at Dawki'],
    excluded: ['Flights', 'Personal snacks', 'Extra adventure activities', 'Travel insurance'],
    routeSummary: 'Guwahati pickup - Shillong - Cherrapunji - root bridge trail - Dawki - Guwahati.',
    mapEmbedUrl: 'https://www.google.com/maps?q=Shillong%20Cherrapunji%20Dawki&output=embed',
    itinerary: [
      { day: 'Day 1', title: 'Guwahati to Shillong', details: 'Pickup, Umiam Lake stop, and Shillong evening.' },
      { day: 'Day 2', title: 'Cherrapunji Waterfalls', details: 'Visit viewpoints, caves, and waterfall sites.' },
      { day: 'Day 3', title: 'Root Bridge Trail', details: 'Guided village walk to living root bridge.' },
      { day: 'Day 4', title: 'Dawki and Mawlynnong', details: 'River boating and clean village visit.' },
      { day: 'Day 5', title: 'Departure', details: 'Return transfer to Guwahati.' }
    ]
  }
];

const eventSeeds = [
  {
    title: 'Vir Das Live in Delhi',
    description: 'A ticketed stand-up comedy night with sharp storytelling, travel humor, and a theatre-style seating setup.',
    date: new Date('2026-06-28'),
    time: '20:00',
    venue: 'Siri Fort Auditorium',
    city: 'Delhi',
    category: 'Stand-up',
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg',
    price: 28,
    totalSeats: 80
  },
  {
    title: 'India vs Sri Lanka T20 Fan Night',
    description: 'A stadium-style cricket screening and fan event with food stalls, contests, and live commentary.',
    date: new Date('2026-07-12'),
    time: '18:30',
    venue: 'Phoenix Marketcity Arena',
    city: 'Mumbai',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/163452/cricket-ball-stadium-the-pitch-163452.jpeg',
    price: 18,
    totalSeats: 120
  },
  {
    title: 'Bengaluru Indie Music Weekend',
    description: 'A curated concert evening featuring indie bands, food pop-ups, and open-air seating.',
    date: new Date('2026-08-02'),
    time: '19:00',
    venue: 'Jayamahal Palace Grounds',
    city: 'Bengaluru',
    category: 'Concert',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
    price: 32,
    totalSeats: 150
  },
  {
    title: 'Kolkata Football Derby Screening',
    description: 'A high-energy football match screening with fan zones, chants, and local food counters.',
    date: new Date('2026-08-16'),
    time: '17:00',
    venue: 'Salt Lake Fan Park',
    city: 'Kolkata',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg',
    price: 15,
    totalSeats: 100
  },
  {
    title: 'Jaipur Open Badminton Tournament',
    description: 'A weekend sports tournament for amateur players and spectators with knockout fixtures.',
    date: new Date('2026-09-05'),
    time: '09:00',
    venue: 'Sawai Indoor Sports Complex',
    city: 'Jaipur',
    category: 'Tournament',
    image: 'https://images.pexels.com/photos/2202685/pexels-photo-2202685.jpeg',
    price: 12,
    totalSeats: 90
  },
  {
    title: 'Pune Heritage Marathon',
    description: 'A city marathon experience with 5K, 10K, and half-marathon routes around heritage landmarks.',
    date: new Date('2026-10-11'),
    time: '05:30',
    venue: 'Shaniwar Wada Start Line',
    city: 'Pune',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg',
    price: 20,
    totalSeats: 200
  },
  {
    title: 'Goa Monsoon Food Festival',
    description: 'A coastal food and music festival with local chefs, seafood counters, and cultural performances.',
    date: new Date('2026-07-26'),
    time: '16:00',
    venue: 'Campal Gardens',
    city: 'Panaji',
    category: 'Festival',
    image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg',
    price: 22,
    totalSeats: 140
  },
  {
    title: 'Triund Weekend Trek Group',
    description: 'A guided community trekking group for beginners with basic camping support and local trek leaders.',
    date: new Date('2026-09-19'),
    time: '06:00',
    venue: 'McLeod Ganj Main Square',
    city: 'Dharamshala',
    category: 'Community',
    image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg',
    price: 40,
    totalSeats: 35
  }
];

async function ensureUser({ name, email, password, role }) {
  const existing = await User.findOne({ email });
  if (existing) return existing;

  const hashedPassword = await bcrypt.hash(password, 12);
  return User.create({ name, email, password: hashedPassword, role });
}

async function ensurePackage(data) {
  const exists = await Trip.findOne({ title: data.title });
  if (!exists) {
    await Trip.create(data);
  }
}

async function ensureEvent(data, adminId) {
  const exists = await Event.findOne({ title: data.title });
  if (!exists) {
    await Event.create({
      ...data,
      source: 'platform',
      approvalStatus: 'approved',
      organizerName: 'Destinex Experiences Team',
      organizerEmail: 'events@destinex.test',
      organizerCity: data.city,
      createdBy: adminId
    });
  }
}

async function seedDemoData() {
  const admin = await ensureUser({
    name: 'Admin User',
    email: 'admin@destinex.test',
    password: 'password123',
    role: 'admin'
  });

  await ensureUser({
    name: 'Demo User',
    email: 'user@destinex.test',
    password: 'password123',
    role: 'user'
  });

  await Promise.all(packageSeeds.map(ensurePackage));
  await Promise.all(eventSeeds.map((event) => ensureEvent(event, admin._id)));

  console.log('Demo users, packages, and platform events checked');
  console.log('Admin: admin@destinex.test / password123');
  console.log('User: user@destinex.test / password123');
}

module.exports = seedDemoData;
