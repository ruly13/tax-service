import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Shield, MapPin, Clock, FileCheck, Users, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/jakarta/1920/1080?blur=2"
            alt="Jakarta Cityscape"
            fill
            className="object-cover opacity-20"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-300 text-sm font-medium mb-6">
              <Shield size={16} />
              <span>Dipercaya oleh 500+ Perusahaan di Seluruh Indonesia</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Layanan Pajak Kendaraan Profesional di Seluruh Indonesia
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Kami menyederhanakan kepatuhan kendaraan perusahaan dan individu Anda. Dari perpanjangan pajak tahunan hingga balik nama yang kompleks, para ahli kami menangani semuanya dengan cepat, transparan, dan jangkauan nasional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2">
                Dapatkan Konsultasi Gratis <ArrowRight size={20} />
              </Link>
              <Link href="/services" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center text-center">
                Jelajahi Layanan Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Mengapa Memilih Nusantara Tax Services?</h2>
            <p className="text-slate-600 text-lg">Kami membawa efisiensi, transparansi, dan kepastian hukum untuk kebutuhan administrasi kendaraan Anda.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: 'Jangkauan Nasional', desc: 'Beroperasi di seluruh 38 provinsi di Indonesia, menangani mutasi lintas daerah dengan lancar.' },
              { icon: Clock, title: 'Cepat & Efisien', desc: 'Proses yang disederhanakan untuk memastikan dokumen Anda diproses dalam waktu sesingkat mungkin.' },
              { icon: Shield, title: '100% Legal & Patuh', desc: 'Kami bekerja langsung dengan SAMSAT dan otoritas lokal untuk menjamin keaslian dokumen.' },
            ].map((feature, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center text-blue-700 mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Solusi Perpajakan Komprehensif</h2>
              <p className="text-slate-600 text-lg">Dari kendaraan tunggal hingga armada perusahaan besar, kami menyediakan layanan administrasi ujung-ke-ujung.</p>
            </div>
            <Link href="/services" className="text-blue-700 font-semibold flex items-center gap-2 hover:text-blue-800 transition-colors">
              Lihat Semua Layanan <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Perpanjangan Pajak Tahunan', desc: 'Perpanjangan STNK Tahunan tanpa repot mengantre.' },
              { title: 'Perpanjangan Plat 5 Tahunan', desc: 'Ganti Plat & Perpanjangan STNK 5 Tahunan termasuk cek fisik kendaraan.' },
              { title: 'Balik Nama Kendaraan', desc: 'Balik Nama (BBN-KB) untuk kendaraan bekas yang baru dibeli.' },
              { title: 'Mutasi Daerah', desc: 'Cabut Berkas & Mutasi untuk kendaraan yang berpindah antar provinsi.' },
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors group">
                <FileCheck className="text-blue-600 mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{service.desc}</p>
                <Link href="/services" className="text-blue-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Pelajari lebih lanjut <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://picsum.photos/seed/office/800/1000"
                alt="Our Professional Team"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-8">
                <div className="flex items-center gap-4 text-white">
                  <div className="bg-blue-600 p-3 rounded-full">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">15+ Tahun</p>
                    <p className="text-slate-200 text-sm">Pengalaman Industri</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Mitra Terpercaya Anda dalam Administrasi Kendaraan</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Didirikan dengan misi untuk menghilangkan gesekan birokrasi perpajakan kendaraan di Indonesia, Nusantara Tax Services telah berkembang menjadi mitra terpercaya bagi individu dan perusahaan multinasional.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Manajer akun khusus untuk klien perusahaan',
                  'Harga transparan tanpa biaya tersembunyi',
                  'Penanganan dan pengiriman dokumen yang aman',
                  'Pelacakan status real-time untuk aplikasi Anda'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={20} />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Baca Kisah Kami <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Apa Kata Klien Kami</h2>
            <p className="text-slate-400 text-lg">Jangan hanya percaya kata-kata kami. Inilah pendapat perusahaan-perusahaan di seluruh Indonesia tentang layanan kami.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Budi Santoso', role: 'Manajer Armada, PT Logistik Cepat', quote: 'Mengelola pajak untuk 200+ truk dulunya adalah mimpi buruk. Nusantara menangani semuanya dengan lancar di 5 provinsi.' },
              { name: 'Sarah Wijaya', role: 'Direktur HR, TechIndo', quote: 'Kami menggunakan layanan mereka untuk semua kendaraan eksekutif kami. Cepat, profesional, dan sangat dapat diandalkan.' },
              { name: 'Ahmad Reza', role: 'Klien Individu', quote: 'Saya perlu memutasi mobil saya dari Jakarta ke Bali. Mereka menangani seluruh proses tanpa saya harus mengunjungi SAMSAT sekalipun.' },
            ].map((testimonial, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-slate-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">Siap Menyederhanakan Pajak Kendaraan Anda?</h2>
          <p className="text-blue-100 text-xl mb-10">Hubungi kami hari ini untuk konsultasi gratis dan penawaran yang disesuaikan dengan kebutuhan spesifik Anda.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg">
              Hubungi Kami Sekarang
            </Link>
            <a href="tel:+62215550123" className="bg-blue-700 text-white hover:bg-blue-800 px-8 py-4 rounded-lg font-bold text-lg transition-colors border border-blue-500">
              Hubungi +62 21 555 0123
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
