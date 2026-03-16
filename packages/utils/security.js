/**
 * ByLian Gadget - PII Data Masking Utility
 * Senior Architecture: Privacy by Design (UU PDP Compliance)
 */

/**
 * Mask Email (e.g., lian.t***@bylian.com)
 */
exports.maskEmail = (email) => {
  if (!email || !email.includes('@')) return email;
  const [user, domain] = email.split('@');
  if (user.length <= 3) return `***@${domain}`;
  return `${user.substring(0, 3)}***@${domain}`;
};

/**
 * Mask Phone (e.g., +62 812 **** 5678)
 */
exports.maskPhone = (phone) => {
  if (!phone) return phone;
  const cleaned = phone.toString().replace(/\D/g, '');
  if (cleaned.length < 10) return '****';
  return `+${cleaned.substring(0, 2)} ${cleaned.substring(2, 5)} **** ${cleaned.substring(cleaned.length - 4)}`;
};

/**
 * Mask Name (e.g., Lian U****)
 */
exports.maskName = (name) => {
  if (!name) return name;
  const names = name.split(' ');
  if (names.length === 1) return `${names[0].substring(0, 1)}****`;
  return `${names[0]} ${names[1].substring(0, 1)}****`;
};

/**
 * Generic Mask Object (Super Logic: Recursive masking for logs)
 */
exports.maskObject = (obj) => {
  const sensitiveKeys = ['email', 'phone', 'password', 'address', 'accountNumber'];
  const masked = { ...obj };

  for (const key in masked) {
    if (sensitiveKeys.includes(key)) {
      if (key === 'email') masked[key] = this.maskEmail(masked[key]);
      else if (key === 'phone') masked[key] = this.maskPhone(masked[key]);
      else masked[key] = '********';
    } else if (typeof masked[key] === 'object' && masked[key] !== null) {
      masked[key] = this.maskObject(masked[key]);
    }
  }

  return masked;
};
