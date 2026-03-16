const express = require('express');
const { logger } = require('@bylian/utils');
const matchingEngine = require('./services/matchingEngine');
const FibonacciHeap = require('./services/priorityQueue');

const app = express();
app.use(express.json());

const bookingQueue = new FibonacciHeap();

/**
 * Endpoint: Register Booking
 * Super Logic: Fibonacci-based priority insertion
 */
app.post('/api/bookings', (req, res) => {
  const { userId, branchId, priority, details } = req.body;
  
  logger.info(`📝 Booking: User [${userId}] mendaftar jadwal pengambilan (Priority: ${priority})`);
  
  const node = bookingQueue.insert(priority, { userId, branchId, details, timestamp: Date.now() });
  
  res.status(201).json({ 
    success: true, 
    message: 'Booking berhasil didaftarkan ke antrean prioritas.',
    queueCount: bookingQueue.count
  });
});

/**
 * Endpoint: Process Top Booking
 */
app.post('/api/bookings/process-next', (req, res) => {
  const nextBooking = bookingQueue.extractMin();
  
  if (!nextBooking) {
    return res.status(404).json({ success: false, message: 'Tidak ada booking dalam antrean.' });
  }

  logger.info(`🎯 Booking Processor: Memproses booking prioritas tertinggi untuk User [${nextBooking.value.userId}]`);
  
  res.json({ success: true, booking: nextBooking.value });
});

/**
 * Endpoint: Optimal Branch Pairing
 */
app.post('/api/bookings/optimize-matches', (req, res) => {
  const { userPrefs, branchPrefs } = req.body;
  const matches = matchingEngine.match(userPrefs, branchPrefs);
  res.json({ success: true, matches });
});

const PORT = process.env.PORT || 3008;
app.listen(PORT, () => {
  logger.info(`🚀 Booking Service online di port ${PORT} (Super Logic Ready)`);
});
