import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ByLian Gadget – Gadget & Elektronik Terlengkap di Indonesia',
  description: 'Beli Online, Pickup di Cabang Tegal atau Kota Jawa Lainnya, Garansi Resmi, dan Cicilan 0%.',
  keywords: 'Gadget, Smartphone, Laptop, ByLian, Tegal, Electronik, Indonesia',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <header className="sticky top-0 z-50 glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-black tracking-tighter gold-gradient">ByLian Gadget</h1>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="/" className="text-white hover:gold-gradient transition-colors">Beranda</a>
              <a href="/produk" className="text-text-muted hover:text-white transition-colors">Produk</a>
              <a href="/cabang" className="text-text-muted hover:text-white transition-colors">Cabang</a>
              <a href="/cicilan" className="text-text-muted hover:text-white transition-colors">Kalkulator Cicilan</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full text-sm transition-all">Masuk</button>
              <button className="bg-[#D4AF37] hover:brightness-110 px-6 py-2 rounded-full text-sm font-bold text-black transition-all">Daftar</button>
            </div>
          </header>
          
          <main className="flex-grow">
            {children}
          </main>

          <footer className="border-t border-white/5 bg-brand-surface py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-4">
                <h2 className="text-lg font-bold gold-gradient italic">ByLian Gadget</h2>
                <p className="text-sm text-text-muted">Pusat di Tegal, Cabang di Seluruh Pulau Jawa. Gadget Impian, Harga Nyaman.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-white font-bold">Layanan</h3>
                <ul className="text-sm text-text-muted space-y-2">
                  <li>Booking Pickup Cabang</li>
                  <li>Virtual Demo Produk</li>
                  <li>Cicilan 0%</li>
                  <li>Klaim Garansi</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-white font-bold">Kota Cabang</h3>
                <ul className="text-sm text-text-muted space-y-2">
                  <li>Tegal (Pusat)</li>
                  <li>Jakarta</li>
                  <li>Bandung</li>
                  <li>Semarang</li>
                  <li>Surabaya</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-white font-bold">Bantuan</h3>
                <ul className="text-sm text-text-muted space-y-2">
                  <li>Hubungi Kami</li>
                  <li>Tentang Kami</li>
                  <li>Syarat & Ketentuan</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 text-center text-xs text-text-muted border-t border-white/5 pt-8">
              © 2026 ByLian Gadget. Proudly Built in Tegal, Central Java.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
