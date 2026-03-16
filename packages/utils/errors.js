/**
 * ByLian Gadget - Hierarchical Error Registry
 * Senior Architecture: Standardized Indonesian Communication
 */

const ErrorRegistry = {
  AUTH: {
    USER_NOT_FOUND: 'Akun tidak ditemukan. Silakan cek kembali email Anda.',
    INVALID_PASSWORD: 'Password yang Anda masukkan salah. Keamanan adalah prioritas kami.',
    TOKEN_EXPIRED: 'Sesi Anda telah berakhir demi keamanan. Silakan login kembali.',
    RATE_LIMIT: 'Terlalu banyak percobaan. Silakan tunggu 15 menit demi keamanan akun Anda.'
  },
  STOCK: {
    OUT_OF_STOCK: 'Maaf, stok baru saja habis di cabang ini. Tim kami sedang melakukan restock.',
    INSUFFICIENT_LIMIT: 'Maaf, pembelian produk ini dibatasi maksimal 5 unit per transaksi.',
    BRANCH_UNAVAILABLE: 'Cabang yang dipilih sedang tutup atau tidak melayani pengambilan saat ini.'
  },
  PAYMENT: {
    REJECTED: 'Pembayaran ditolak oleh penyedia layanan. Silakan gunakan metode lain.',
    TIMEOUT: 'Waktu pembayaran habis. Pesanan Anda telah dibatalkan secara otomatis.',
    FRAUD_SUSPECT: 'Transaksi ini memerlukan verifikasi tambahan dari tim keamanan ByLian.'
  },
  GENERAL: {
    SERVER_ERROR: 'Terjadi kendala teknis. Tim engineer ByLian Tegal sedang menanganinya.',
    MAINTENANCE: 'Sistem kami sedang dalam pemeliharaan rutin untuk meningkatkan layanan.'
  }
};

/**
 * Get localized message based on code
 */
const getErrorMessage = (code, category = 'GENERAL') => {
  return ErrorRegistry[category]?.[code] || ErrorRegistry.GENERAL.SERVER_ERROR;
};

module.exports = { ErrorRegistry, getErrorMessage };
