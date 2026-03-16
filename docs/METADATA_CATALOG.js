/**
 * ByLian Gadget - Architectural Metadata Catalog (Step 38)
 * Senior Architecture: System Transparency & Governance
 */

const MetadataCatalog = {
  platform: 'ByLian Gadget Enterprise',
  owner: 'Engineering Team Tegal Pusat',
  version: '2.0.0 (Unicorn Edition)',
  
  SERVICES: {
    AUTH: { port: 4001, db: 'users_db', events: ['user.registered', 'user.login'] },
    PRODUCT: { port: 4002, db: 'catalogue_db', events: ['product.updated'] },
    BRANCH: { port: 4003, db: 'locations_db', events: ['stock.synced'] },
    ORDER: { port: 4004, db: 'transactions_db', events: ['order.created', 'payment.success'] },
    NOTIFICATION: { port: 4005, db: 'redis_cache', events: ['socket.broadcast'] }
  },

  DATA_POLICY: {
    ENCRYPTION: 'AES-256-GBC',
    COMPLIANCE: 'UU PDP Indonesia 2022',
    RETENTION: '7 Years for Financial Records'
  },

  CRITICAL_PATHS: {
    CHECKOUT: 'Auth -> Product (Lock) -> Order (ACID) -> Stripe -> Branch (DECR)',
    RECOMMENDATION: 'AI Weighted Matrix -> Product Search Index'
  }
};

module.exports = MetadataCatalog;
