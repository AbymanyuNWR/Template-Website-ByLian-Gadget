const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Stable Marriage Engine (Step 81)
 * Senior Architecture: Matching users to branches optimally.
 */
class MatchingEngine {
  /**
   * Gale-Shapley Algorithm O(N^2)
   * Guaranteed to find a stable matching.
   * @param {Object} userPrefs - { userId: [branchId1, branchId2...] }
   * @param {Object} branchPrefs - { branchId: [userId1, userId2...] }
   */
  match(userPrefs, branchPrefs) {
    logger.info('🛰️ MatchingEngine: Memulai kalkulasi pasangan stabil (Gale-Shapley)...');
    
    const users = Object.keys(userPrefs);
    const freeUsers = [...users];
    const userMatchedTo = {}; // user -> branch
    const branchMatchedTo = {}; // branch -> user
    const userNextProposal = {}; // userId -> index in pref list

    users.forEach(u => userNextProposal[u] = 0);

    while (freeUsers.length > 0) {
      const user = freeUsers.shift();
      const prefs = userPrefs[user];
      
      if (userNextProposal[user] >= prefs.length) continue;

      const branch = prefs[userNextProposal[user]];
      userNextProposal[user]++;

      if (!branchMatchedTo[branch]) {
        // Branch is free
        branchMatchedTo[branch] = user;
        userMatchedTo[user] = branch;
        logger.debug(`🔗 Match: Branch [${branch}] terikat sementara dengan User [${user}]`);
      } else {
        const currentUser = branchMatchedTo[branch];
        const bPrefs = branchPrefs[branch];

        // Check if branch prefers 'user' over 'currentUser'
        if (bPrefs.indexOf(user) < bPrefs.indexOf(currentUser)) {
          // Branch ditches current and takes new
          branchMatchedTo[branch] = user;
          userMatchedTo[user] = branch;
          userMatchedTo[currentUser] = null;
          freeUsers.push(currentUser);
          logger.debug(`🔄 Match Update: Branch [${branch}] mengganti [${currentUser}] dengan [${user}]`);
        } else {
          // User rejected, remains free
          freeUsers.push(user);
        }
      }
    }

    logger.info('✅ MatchingEngine: Kalkulasi selesai. Pasangan stabil ditemukan.');
    return userMatchedTo;
  }
}

module.exports = new MatchingEngine();
