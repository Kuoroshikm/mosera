import express from 'express';
import appConfig from '../../appconfig.js';

const router = express.Router();

// In-memory archival stores for visitor reservations and inquiries
const reservationsStore = [];
const inquiriesStore = [];

function createReferenceCode(prefix) {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${randomDigits}`;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

router.get('/config', (_req, res) => {
  res.json({
    brand: appConfig.brand,
    theme: appConfig.theme,
    navigation: appConfig.navigation,
    hero: appConfig.hero,
    aboutDialog: appConfig.aboutDialog,
    visit: appConfig.visit,
    contact: appConfig.contact,
    validation: appConfig.validation,
  });
});

router.get('/catalog', (req, res) => {
  const { period, status } = req.query;

  let artworks = appConfig.collections.items;
  if (typeof period === 'string' && period !== 'All') {
    artworks = artworks.filter(
      (item) => item.period.toLowerCase() === period.toLowerCase()
    );
  }

  let exhibitions = appConfig.featuredExhibitions.items;
  if (typeof status === 'string' && status !== 'all') {
    exhibitions = exhibitions.filter(
      (item) => item.status.toLowerCase() === status.toLowerCase()
    );
  }

  res.json({
    featuredExhibitions: {
      ...appConfig.featuredExhibitions,
      items: exhibitions,
    },
    upcomingEvents: appConfig.upcomingEvents,
    collections: {
      ...appConfig.collections,
      items: artworks,
    },
    artists: appConfig.artists,
  });
});

router.post('/reservations', (req, res) => {
  const {
    visitorName,
    visitorEmail,
    visitDate,
    timeSlot,
    ticketTypeId,
    quantity,
  } = req.body || {};

  if (!visitorName || typeof visitorName !== 'string' || visitorName.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter a valid full name.' });
  }

  if (!isValidEmail(visitorEmail)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (!visitDate || typeof visitDate !== 'string') {
    return res.status(400).json({ error: 'Please select a preferred visit date.' });
  }

  const parsedDate = new Date(`${visitDate}T12:00:00`);
  if (Number.isNaN(parsedDate.getTime())) {
    return res.status(400).json({ error: 'The selected visit date is invalid.' });
  }
  if (parsedDate.getDay() === 1) {
    return res.status(400).json({
      error: 'The museum is closed on Mondays for conservation maintenance. Please choose Tuesday through Sunday.',
    });
  }

  if (!appConfig.visit.timeSlots.includes(timeSlot)) {
    return res.status(400).json({ error: 'Please choose an available entry time slot.' });
  }

  const selectedTier = appConfig.visit.ticketPrices.find((t) => t.id === ticketTypeId);
  if (!selectedTier) {
    return res.status(400).json({ error: 'Selected ticket tier is unavailable.' });
  }

  const parsedQty = Number(quantity);
  if (
    !Number.isInteger(parsedQty) ||
    parsedQty < 1 ||
    parsedQty > appConfig.validation.maxTicketsPerBooking
  ) {
    return res.status(400).json({
      error: `Quantity must be between 1 and ${appConfig.validation.maxTicketsPerBooking} passes.`,
    });
  }

  const reservation = {
    reference: createReferenceCode('CAM'),
    visitorName: visitorName.trim(),
    visitorEmail: visitorEmail.trim().toLowerCase(),
    visitDate,
    timeSlot,
    ticketTier: selectedTier.label,
    quantity: parsedQty,
    totalAmount: selectedTier.price * parsedQty,
    currency: selectedTier.currency,
    createdAt: new Date().toISOString(),
  };

  reservationsStore.push(reservation);

  return res.status(201).json({
    message: 'Admission reservation confirmed.',
    reservation,
  });
});

router.post('/contact', (req, res) => {
  const { name, email, department, subject, message } = req.body || {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    return res.status(400).json({ error: 'Please enter a concise inquiry subject.' });
  }

  if (
    !message ||
    typeof message !== 'string' ||
    message.trim().length < appConfig.validation.minMessageLength
  ) {
    return res.status(400).json({
      error: `Please include at least ${appConfig.validation.minMessageLength} characters in your message.`,
    });
  }

  const validDept = appConfig.contact.departments.find((d) => d.name === department);

  const inquiry = {
    reference: createReferenceCode('INQ'),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    department: validDept ? validDept.name : appConfig.contact.departments[0].name,
    subject: subject.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  inquiriesStore.push(inquiry);

  return res.status(201).json({
    message: 'Your inquiry has been logged with our curatorial desk.',
    inquiry,
  });
});

export default router;
