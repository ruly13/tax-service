import { MapPin, CheckCircle2 } from 'lucide-react';

const regions = [
  {
    name: 'Jawa & Bali',
    description: 'Pusat operasional utama kami dengan akses langsung ke semua kantor SAMSAT besar.',
    provinces: ['DKI Jakarta', 'Banten', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali']
  },
  {
    name: 'Sumatera',
    description: 'Jangkauan komprehensif di seluruh pulau Sumatera.',
    provinces: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Bangka Belitung', 'Bengkulu', 'Lampung']
  },
  {
    name: 'Kalimantan',
    description: 'Melayani armada pertambangan, perkebunan, dan perusahaan di seluruh Kalimantan.',
    provinces: ['Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara']
  },
  {
    name: 'Sulawesi & Indonesia Timur',
    description: 'Pemrosesan dokumen yang andal untuk wilayah timur.',
    provinces: ['Sulawesi Selatan', 'Sulawesi Utara', 'Sulawesi Tengah', 'Sulawesi Tenggara', 'Gorontalo', 'Sulawesi Barat', 'NTB', 'NTT', 'Maluku', 'Papua']
  }
];

export default function AreasPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-900/50 text-blue-400 mb-6">
            <MapPin size={32} />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">Area Layanan Nasional</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Nusantara Tax Services beroperasi di seluruh 38 provinsi di Indonesia. Di mana pun kendaraan Anda terdaftar, kami dapat memprosesnya.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Keahlian Lintas Daerah</h2>
          <p className="text-slate-600 text-lg">
            Salah satu kekuatan inti kami adalah menangani mutasi kendaraan antar provinsi (Cabut Berkas). Kami memiliki jaringan agen terpercaya di setiap kota besar untuk memastikan kelancaran transisi dokumen antar daerah.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {regions.map((region, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{region.name}</h3>
              <p className="text-slate-600 mb-6">{region.description}</p>
              
              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                {region.provinces.map((province, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                    <span className="text-slate-700 text-sm font-medium">{province}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Perlu Memutasi Kendaraan?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Memindahkan kendaraan dari Jakarta ke Bali? Atau Medan ke Surabaya? Kami menangani seluruh proses "Cabut Berkas" dan pendaftaran sehingga Anda tidak perlu bepergian.
          </p>
          <a href="/contact" className="inline-block bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg transition-colors">
            Konsultasi dengan Pakar Kami
          </a>
        </div>
      </div>
    </div>
  );
}
