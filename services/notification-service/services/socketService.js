const Redis = require('ioredis');
const { Server } = require('socket.io');
const { db: dbConfig } = require('@bylian/config');
const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Real-time Notification Engine
 * Senior Architecture: Pub/Sub Bridge
 */

// 1. Socket.io Control
let io;

exports.init = (httpServer) => {
  io = new Server(httpServer, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
  });

  // 2. REDIS PUB/SUB LISTENER
  const sub = new Redis(dbConfig.redis);
  sub.subscribe('inventory_change', 'order_status_change');

  sub.on('message', (channel, message) => {
    const data = JSON.parse(message);
    logger.info(`📡 Pub/Sub Received: ${channel} -> ${data.productId}`);

    if (channel === 'inventory_change') {
      // Global broadcast for stock updates on product pages
      io.emit('stock_update', data);
    }

    if (channel === 'order_status_change') {
      // Targeted push to specific user
      io.to(`user:${data.userId}`).emit('notification', {
        title: 'Update Pesanan',
        message: data.message,
        type: 'info'
      });
    }
  });

  // 3. SOCKET CONNECTIONS
  io.on('connection', (socket) => {
    logger.debug(`🔌 Socket Connected: ${socket.id}`);

    // Join Private Channel
    socket.on('authenticate', (userId) => {
      socket.join(`user:${userId}`);
      logger.info(`👤 User ${userId} terautentikasi di Socket.io`);
    });

    // Handle Live Chat Agent
    socket.on('agent_message', (payload) => {
       // Logic for cross-cabang chat
       io.to(`user:${payload.userId}`).emit('chat_received', payload);
    });

    socket.on('disconnect', () => {
      logger.debug(`🔌 Socket Disconnected: ${socket.id}`);
    });
  });

  return io;
};

/**
 * Manual Trigger for specific notifications
 */
exports.notifyUser = (userId, title, message) => {
  if (io) {
    io.to(`user:${userId}`).emit('notification', { title, message, timestamp: Date.now() });
    logger.info(`📢 Notifikasi dikirim ke User ${userId}: ${title}`);
  }
};
