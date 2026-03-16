const { logger } = require('@bylian/utils');

/**
 * ByLian Gadget - Automated Payroll Engine (Step 93)
 * Senior Architecture: Human Capital Management
 */
class PayrollEngine {
  /**
   * Calculate Monthly Salary
   * @param {Object} employee - Employee master data
   * @param {Object} attendance - Attendance data (Days present/Total working days)
   * @param {Number} performanceBonus - Performance multiplier
   */
  calculateSalary(employee, attendance, performanceBonus = 0) {
    logger.info(`💸 Payroll: Menghitung gaji untuk ${employee.name} (${employee.role})`);

    const baseSalary = employee.baseSalary || 5000000; // Rp 5jt default
    const attendanceRatio = attendance.daysPresent / attendance.workingDays;
    
    // 1. DEDUCTION LOGIC: Unpaid Leave
    const actualBase = baseSalary * attendanceRatio;
    
    // 2. BONUS LOGIC (Super Logic: Performance & Seniority)
    const seniorityBonus = (employee.yearsOfService || 0) * 100000;
    const totalEarnings = actualBase + seniorityBonus + performanceBonus;

    // 3. TAX & INSURANCE (PPH21 & BPJS Simulation)
    const tax = totalEarnings * 0.05; // 5% PPh21
    const bpjs = 150000; // Fixed simulation
    
    const takeHomePay = Math.round(totalEarnings - tax - bpjs);

    logger.debug(`✅ Payroll Success: ${employee.name} Take Home Pay: Rp ${takeHomePay.toLocaleString('id-ID')}`);

    return {
      employeeId: employee.id,
      name: employee.name,
      period: 'Monthly',
      breakdown: {
        base: actualBase,
        bonus: seniorityBonus + performanceBonus,
        deductions: tax + bpjs
      },
      finalAmount: takeHomePay,
      timestamp: new Date()
    };
  }
}

module.exports = new PayrollEngine();
