const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const { formatIDR } = require('@bylian/utils');

/**
 * ByLian Gadget - Enterprise Invoice Generator
 * Senior Architect Implementation: Vector-perfect PDF branding
 */
exports.generateInvoicePDF = async (order) => {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);
  const { width, height } = page.getSize();
  
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // 1. BRANDING HEADER
  page.drawRectangle({
    x: 0,
    y: height - 100,
    width,
    height: 100,
    color: rgb(0.039, 0.039, 0.043), // ByLian Deep Midnight
  });

  page.drawText('ByLian Gadget', {
    x: 50,
    y: height - 60,
    size: 28,
    font: boldFont,
    color: rgb(0.831, 0.686, 0.216), // ByLian Royal Gold (#D4AF37)
  });

  page.drawText('FAKTUR PEMBELIAN RESMI', {
    x: 50,
    y: height - 85,
    size: 10,
    font: boldFont,
    color: rgb(1, 1, 1),
  });

  // 2. ORDER INFO
  page.drawText(`Nomor Invoice: ${order.invoiceId}`, { x: 400, y: height - 60, size: 10, font });
  page.drawText(`Tanggal: ${new Date(order.createdAt).toLocaleDateString('id-ID')}`, { x: 400, y: height - 75, size: 10, font });
  page.drawText(`Status: ${order.status.toUpperCase()}`, { x: 400, y: height - 90, size: 10, font: boldFont });

  // 3. ADDRESSING (SUPER LOGIC: Branch vs Delivery)
  page.drawText('DETAIL PENERIMA:', { x: 50, y: height - 140, size: 12, font: boldFont });
  page.drawText(order.user.name || 'Pelanggan ByLian', { x: 50, y: height - 160, size: 10, font });
  
  if (order.deliveryMethod === 'pickup_cabang') {
    page.drawText('METODE: AMBIL DI CABANG (STORE PICKUP)', { x: 50, y: height - 180, size: 10, font: boldFont, color: rgb(0.83, 0.69, 0.22) });
    page.drawText(`Lokasi: ${order.pickupDetails.branchName}`, { x: 50, y: height - 195, size: 9, font });
  } else {
    page.drawText('METODE: PENGIRIMAN KURIR EKSPRES', { x: 50, y: height - 180, size: 10, font: boldFont });
  }

  // 4. ITEMS TABLE (SUPER ALGORITHM: Dynamic Row Generation)
  const tableTop = height - 250;
  page.drawRectangle({ x: 50, y: tableTop - 20, width: 500, height: 25, color: rgb(0.95, 0.95, 0.95) });
  page.drawText('PRODUK', { x: 60, y: tableTop - 15, size: 10, font: boldFont });
  page.drawText('QTY', { x: 350, y: tableTop - 15, size: 10, font: boldFont });
  page.drawText('HARGA SATUAN', { x: 400, y: tableTop - 15, size: 10, font: boldFont });

  let currentY = tableTop - 45;
  order.items.forEach((item) => {
    page.drawText(item.name, { x: 60, y: currentY, size: 9, font });
    page.drawText(item.quantity.toString(), { x: 350, y: currentY, size: 9, font });
    page.drawText(formatIDR(item.price), { x: 400, y: currentY, size: 9, font });
    currentY -= 20;
  });

  // 5. TOTALS
  const lineY = currentY - 10;
  page.drawLine({ start: { x: 50, y: lineY }, end: { x: 550, y: lineY }, thickness: 1, color: rgb(0, 0, 0) });
  
  page.drawText('TOTAL PEMBAYARAN:', { x: 300, y: lineY - 30, size: 14, font: boldFont });
  page.drawText(formatIDR(order.totalAmount), { x: 430, y: lineY - 30, size: 14, font: boldFont, color: rgb(0.83, 0.69, 0.22) });

  // 6. FOOTER POLICY (Indonesian Legal Context)
  page.drawText('Syarat & Ketentuan:', { x: 50, y: 50, size: 8, font: boldFont });
  page.drawText('1. Harap bawa QR Code ini/KTP saat melakukan pickup di cabang Tegal/cabang lain.', { x: 50, y: 35, size: 7, font });
  page.drawText('2. Garansi resmi berlaku sejak tanggal barang diterima/di-pickup.', { x: 50, y: 25, size: 7, font });
  page.drawText('3. Salinan invoice ini sah sebagai bukti transaksi di ByLian Gadget.', { x: 50, y: 15, size: 7, font });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
};
