/**
 * ByLian Gadget - Indonesian Tax Automation (Step 41)
 * Senior Architecture: Fiscal Compliance Management (ACID)
 */

const PPN_RATE = 0.11; // 11% PPN Indonesia

/**
 * Calculate Tax Breakdown
 * @param {Number} subtotal - Price before tax
 */
exports.calculateTax = (subtotal) => {
  // Use Integer math to avoid float precision issues (Cents-based logic)
  const subtotalCents = Math.round(subtotal * 100);
  const taxCents = Math.round(subtotalCents * PPN_RATE);
  const totalCents = subtotalCents + taxCents;

  return {
    subtotal: subtotalCents / 100,
    tax: taxCents / 100,
    total: totalCents / 100,
    rate: '11%',
    label: 'PPN 11% Terhitung'
  };
};

/**
 * Generate Fiscal Report Data
 */
exports.mapToFiscalReport = (order) => {
    return {
        invoice_id: order.invoiceId,
        date: order.createdAt,
        net_amount: order.subtotal,
        tax_amount: order.taxAmount,
        currency: 'IDR',
        entity: 'CV. ByLian Teknologi Tegal'
    };
};
