const { logger, AppError } = require('@bylian/utils');

/**
 * ByLian Gadget - Granular IAM Service (Step 40)
 * Senior Architecture: Enterprise Access Governance
 */
class IAMService {
  constructor() {
    this.ROLE_PERMISSIONS = {
      SUDO_ADMIN: ['*'], // Full access
      BRANCH_MANAGER: [
          'read:inventory', 'update:inventory', 
          'read:orders', 'update:orders:status',
          'read:staff'
      ],
      STAFF_LOGISTICS: [
          'read:inventory', 
          'read:orders', 'update:orders:pick'
      ]
    };
  }

  /**
   * Authorize Permission
   * @param {String} userRole 
   * @param {String} requiredPermission 
   */
  authorize(userRole, requiredPermission) {
    logger.debug(`🔐 IAM: Memvalidasi izin [${requiredPermission}] untuk role [${userRole}]`);

    const perms = this.ROLE_PERMISSIONS[userRole];
    if (!perms) throw new AppError('Role tidak dikenal dalam sistem ByLian.', 403);

    // 1. SUDO BYPASS
    if (perms.includes('*')) return true;

    // 2. EXACT MATCH
    if (perms.includes(requiredPermission)) return true;

    // 3. WILDCARD MATCH (Super Logic)
    // Supports 'read:*' matches 'read:inventory'
    const [action] = requiredPermission.split(':');
    if (perms.includes(`${action}:*`)) return true;

    logger.warn(`🚫 IAM DENIED: Role ${userRole} tidak memiliki izin ${requiredPermission}`);
    return false;
  }
}

module.exports = new IAMService();
