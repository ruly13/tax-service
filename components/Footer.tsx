import Link from 'next/link';
import { FileText, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <FileText size={20} />
              </div>
              <div>
                <span className="block font-serif font-bold text-xl leading-none text-white">Nusantara</span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-semibold mt-1">Layanan Pajak</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mitra terpercaya Anda untuk perpajakan kendaraan perusahaan dan individu, pemrosesan dokumen, dan kepatuhan di seluruh provinsi di Indonesia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Tautan Cepat</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">Tentang Kami</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Layanan Kami</Link></li>
              <li><Link href="/areas" className="hover:text-blue-400 transition-colors">Area Layanan</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Hubungi Kami</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Portal Klien</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Layanan Utama</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Perpanjangan Pajak Tahunan</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Perpanjangan Plat 5 Tahunan</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Balik Nama (BBN-KB)</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Mutasi Kendaraan</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Manajemen Armada Perusahaan</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Hubungi Kami</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Sudirman Central Business District (SCBD)<br />Jakarta Selatan, 12190<br />Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <span>+62 21 555 0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <span>info@nusantaratatax.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CV Nusantara Tax Services. Hak cipta dilindungi undang-undang.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="hover:text-white transition-colors">Syarat Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
