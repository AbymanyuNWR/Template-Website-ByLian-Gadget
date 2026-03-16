const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Secret Management Wrapper (Step 12)
 * Senior Architecture: Centralized & Validated Configuration
 */
class SecretVault {
  constructor() {
    this.secrets = new Map();
    this.isLoaded = false;
  }

  /**
   * Load secrets from Environment or External KMS
   */
  async initialize() {
    logger.info('🔐 ByLian SecretVault: Menginisialisasi kunci keamanan...');
    
    // In Decacorn phase, this would pull from Vault/KMS
    const required = [
        'JWT_ACCESS_SECRET', 
        'STRIPE_SECRET_KEY', 
        'MONGO_URI'
    ];

    required.forEach(key => {
        if (!process.env[key]) {
            logger.error(`❌ CRITICAL: Secret ${key} tidak ditemukan di environment.`);
            throw new Error(`MISSING_SECRET: ${key}`);
        }
        this.secrets.set(key, process.env[key]);
    });

    this.isLoaded = true;
    logger.info('✅ SecretVault siap: Seluruh kunci terverifikasi.');
  }

  /**
   * Get Secret with safety check
   */
  get(key) {
    if (!this.isLoaded) throw new Error('VAULT_NOT_INITIALIZED');
    const value = this.secrets.get(key);
    if (!value) {
        logger.warn(`⚠️ Warning: Mencoba akses secret ${key} yang tidak terdaftar.`);
    }
    return value;
  }

  /**
   * Mask Secret for Display/Logs
   */
  mask(key) {
      const val = this.get(key);
      if (!val) return 'EMPTY';
      return `${val.substring(0, 4)}****${val.substring(val.length - 4)}`;
  }
}

// Global Singleton
const vault = new SecretVault();
module.exports = vault;
