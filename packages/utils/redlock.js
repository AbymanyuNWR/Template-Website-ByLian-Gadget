const Redis = require('ioredis');
const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Redlock Distributed Consensus (Step 19/78)
 * Senior Architecture: Multi-node Cluster Locking
 */
class Redlock {
  constructor(nodes = []) {
    this.clients = nodes.map(host => new Redis(host));
    this.QUORUM = Math.floor(this.clients.length / 2) + 1;
  }

  /**
   * Acquire Lock across cluster
   */
  async lock(resource, ttl = 5000) {
    const val = Math.random().toString(36).substring(7);
    const start = Date.now();
    let votes = 0;

    logger.debug(`🏗️ Redlock: Menghubungi ${this.clients.length} node untuk resource [${resource}]`);

    // 1. ATTEMPT ACQUISITION ON ALL NODES (Super Logic)
    const results = await Promise.all(this.clients.map(async client => {
        try {
            const res = await client.set(`redlock:${resource}`, val, 'PX', ttl, 'NX');
            return res === 'OK';
        } catch (e) { return false; }
    }));

    votes = results.filter(r => r).length;
    const elapsed = Date.now() - start;
    const validity = ttl - elapsed - 2; // Clock drift safety

    if (votes >= this.QUORUM && validity > 0) {
      logger.info(`✅ Redlock ACQUIRED (Votes: ${votes}/${this.clients.length}) untuk resource [${resource}]`);
      return { resource, val, validity };
    } else {
      // 2. FAIL: RELEASE PARTIAL LOCKS
      await this.unlock({ resource, val });
      logger.warn(`🚫 Redlock FAILED: Quorum tidak terpenuhi.`);
      return null;
    }
  }

  async unlock(lock) {
    const luaScript = `
        if redis.call("get", KEYS[1]) == ARGV[1] then
            return redis.call("del", KEYS[1])
        else
            return 0
        end
    `;

    await Promise.all(this.clients.map(client => 
        client.eval(luaScript, 1, `redlock:${lock.resource}`, lock.val)
    ));
    logger.debug(`🔓 Redlock RELEASED: ${lock.resource}`);
  }
}

module.exports = Redlock;
