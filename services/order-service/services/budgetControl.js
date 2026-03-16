const { logger, AppError } = require('@bylian/utils');

/**
 * ByLian Gadget - Budgetary Control Engine (Step 94)
 * Senior Architecture: Fiscal Discipline & Governance
 */
class BudgetControl {
  constructor() {
    this.budgets = new Map([
        ['MARKETING', 500000000], // 500jt IDR
        ['LOGISTICS', 200000000], 
        ['TECH_INFRA', 150000000]
    ]);
    this.spending = new Map();
  }

  /**
   * Authorize Spending
   * Algorithm: Current_Spent + New_Request <= Allocated_Limit
   */
  authorize(department, amount) {
    logger.info(`💰 Budget Check: Departemen ${department} meminta dana Rp ${amount.toLocaleString('id-ID')}`);

    const limit = this.budgets.get(department);
    if (!limit) throw new AppError('Departemen tidak valid untuk alokasi dana.', 400);

    const currentSpent = this.spending.get(department) || 0;
    
    // 1. BLOCK IF OVER BUDGET (Super Logic)
    if (currentSpent + amount > limit) {
      logger.error(`🚫 BUDGET EXCEEDED: ${department} mencoba melewati batas Rp ${limit.toLocaleString('id-ID')}`);
      return { authorized: false, remaining: limit - currentSpent };
    }

    // 2. UPDATE SPENDING
    this.spending.set(department, currentSpent + amount);
    
    logger.info(`✅ Authorized: Dana disetujui. Sisa budget ${department}: Rp ${(limit - (currentSpent + amount)).toLocaleString('id-ID')}`);

    return {
      authorized: true,
      transactionId: `TXB-${Date.now()}`,
      remaining: limit - (currentSpent + amount)
    };
  }
}

module.exports = new BudgetControl();
