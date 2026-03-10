import Link from 'next/link';
import { ArrowRight, FileText, RefreshCw, Truck, FileWarning, Building2, Map, Users } from 'lucide-react';

const services = [
  {
    id: 'annual-tax',
    icon: RefreshCw,
    title: 'Perpanjangan Pajak Kendaraan Tahunan (STNK Tahunan)',
    description: 'Hindari antrean panjang di SAMSAT. Kami menangani pembayaran pajak kendaraan tahunan Anda dengan cepat. Cukup berikan STNK, KTP, dan BPKB asli Anda (atau surat pengantar leasing), dan kami akan memprosesnya dalam waktu 24-48 jam.',
    features: ['Tidak perlu mengantre', 'Waktu penyelesaian cepat', 'Tersedia layanan antar jemput dokumen']
  },
  {
    id: 'five-year-tax',
    icon: FileText,
    title: 'Perpanjangan Pajak & Plat 5 Tahunan',
    description: 'Setiap 5 tahun, kendaraan memerlukan cek fisik untuk memperbarui STNK dan plat nomor (TNKB). Kami menyediakan layanan cek fisik keliling untuk armada perusahaan dan menangani seluruh proses birokrasi.',
    features: ['Cek fisik keliling (Gesek Mesin/Rangka)', 'Pemrosesan plat nomor baru', 'Penanganan dokumen lengkap']
  },
  {
    id: 'ownership-transfer',
    icon: Users,
    title: 'Balik Nama Kepemilikan (BBN-KB)',
    description: 'Membeli kendaraan bekas? Kami memfasilitasi balik nama (BBN-KB) untuk memastikan semua dokumen legal (STNK & BPKB) atas nama Anda atau perusahaan Anda, mencegah pemblokiran pajak di masa depan.',
    features: ['BBN-KB I (Kendaraan Baru) & BBN-KB II (Kendaraan Bekas)', 'Verifikasi kwitansi & faktur', 'Pemrosesan perubahan nama BPKB']
  },
  {
    id: 'mutation',
    icon: Map,
    title: 'Mutasi Antar Daerah',
    description: 'Memindahkan kendaraan Anda ke provinsi yang berbeda? Kami menangani proses "Cabut Berkas" yang rumit dari SAMSAT asal dan pendaftaran di SAMSAT tujuan di seluruh Indonesia.',
    features: ['Transfer dokumen antar provinsi', 'Penyelesaian fiskal', 'Jangkauan jaringan nasional']
  },
  {
    id: 'lost-documents',
    icon: FileWarning,
    title: 'Penggantian Dokumen Hilang/Rusak',
    description: 'Kehilangan STNK atau BPKB Anda? Kami membantu dalam proses hukum untuk mendapatkan penggantinya, termasuk laporan polisi, iklan surat kabar (untuk BPKB), dan pemrosesan SAMSAT.',
    features: ['Bantuan laporan polisi', 'Penanganan iklan legal', 'Penggantian jalur cepat']
  },
  {
    id: 'corporate-fleet',
    icon: Truck,
    title: 'Manajemen Pajak Armada Perusahaan',
    description: 'Layanan B2B khusus untuk perusahaan yang mengelola puluhan atau ratusan kendaraan. Kami menyediakan jadwal dasbor, diskon pemrosesan massal, dan manajer akun khusus.',
    features: ['Pelacakan & peringatan kedaluwarsa pajak', 'Pemrosesan massal', 'Penagihan & pelaporan bulanan']
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">Layanan Kami</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Layanan perpajakan dan administrasi kendaraan komprehensif yang dirancang untuk efisiensi, legalitas, dan ketenangan pikiran.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-10 flex flex-col md:flex-row gap-8 hover:shadow-md transition-shadow">
                <div className="shrink-0">
                  <div className="bg-blue-50 w-20 h-20 rounded-2xl flex items-center justify-center text-blue-600">
                    <Icon size={40} />
                  </div>
                </div>
                <div className="flex-grow">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h2>
                  <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                    <h3 className="font-semibold text-slate-900 mb-3 uppercase tracking-wider text-sm">Fitur Utama:</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="shrink-0 md:w-48 flex flex-col justify-center">
                  <Link href={`/contact?service=${service.id}`} className="w-full bg-slate-900 hover:bg-slate-800 text-white text-center px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                    Minta Layanan
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 text-center">
        <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Butuh Solusi Khusus?</h2>
        <p className="text-slate-600 text-lg mb-8">
          Jika Anda memiliki persyaratan unik atau perlu mengelola armada perusahaan besar, tim kami siap merancang paket layanan khusus untuk Anda.
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors">
          Hubungi Pakar Kami <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
