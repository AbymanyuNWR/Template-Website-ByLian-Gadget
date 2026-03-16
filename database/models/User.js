const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Hardened User Model
 * Visual Sovereignty: PII Masking & Security
 */
class User {
  constructor(data) {
    this.id = data.id;
    this.email = data.email;
    this.passwordHash = data.passwordHash;
    this.role = data.role || 'user';
    this.createdAt = data.createdAt || new Date();
    this.lastLogin = data.lastLogin;
    this._piiFields = ['email', 'phone', 'address'];
  }

  /**
   * SUPER LOGIC: Automatic PII Masking for logs/analytics
   */
  toSafeObject() {
    const safe = { ...this };
    delete safe.passwordHash;
    
    this._piiFields.forEach(field => {
      if (safe[field]) {
        safe[field] = this._mask(safe[field]);
      }
    });

    return safe;
  }

  _mask(value) {
    if (typeof value !== 'string') return value;
    if (value.includes('@')) { // Email masking
      const [user, domain] = value.split('@');
      return `${user[0]}***@${domain}`;
    }
    return `${value.substring(0, 3)}****`;
  }

  validate() {
    if (!this.email || !this.email.includes('@')) throw new Error('Invalid email structure');
    if (!this.passwordHash) throw new Error('Password hash mandatory');
    return true;
  }
}

module.exports = User;
