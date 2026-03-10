import Image from 'next/image';
import { Target, Eye, ShieldCheck, Users, Award, Clock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">Tentang Nusantara Tax Services</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Kami adalah agen perpajakan kendaraan dan pemrosesan dokumen terkemuka di Indonesia, berdedikasi untuk memberikan solusi administratif yang lancar, legal, dan efisien.
          </p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Kisah Kami</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  Didirikan pada tahun 2008, Nusantara Tax Services bermula sebagai agen lokal kecil di Jakarta, membantu individu menavigasi proses perpajakan kendaraan yang seringkali rumit dan memakan waktu.
                </p>
                <p>
                  Menyadari beban administratif yang sangat besar yang dihadapi oleh perusahaan yang mengelola armada besar, kami memperluas operasi kami. Saat ini, kami berdiri sebagai CV komprehensif yang menawarkan jangkauan nasional di seluruh 38 provinsi di Indonesia.
                </p>
                <p>
                  Pemahaman mendalam kami tentang peraturan daerah, dikombinasikan dengan hubungan kuat kami dengan kantor SAMSAT setempat, memungkinkan kami untuk memberikan kecepatan dan keandalan layanan yang tak tertandingi.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <Image src="https://picsum.photos/seed/office1/400/400" alt="Office" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image src="https://picsum.photos/seed/office2/400/600" alt="Team" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image src="https://picsum.photos/seed/office3/400/600" alt="Meeting" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <Image src="https://picsum.photos/seed/office4/400/400" alt="Work" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-700 mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Misi Kami</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Untuk menyederhanakan proses administrasi dan perpajakan kendaraan di Indonesia dengan menyediakan layanan yang transparan, efisien, dan sepenuhnya patuh kepada individu maupun perusahaan.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
              <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-700 mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Visi Kami</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Menjadi mitra administrasi kendaraan yang paling terpercaya dan berteknologi maju di Asia Tenggara, menetapkan standar untuk keandalan dan layanan pelanggan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Nilai-Nilai Inti Kami</h2>
            <p className="text-slate-600 text-lg">Prinsip-prinsip yang memandu setiap interaksi dan transaksi yang kami tangani.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'Integritas', desc: 'Kami beroperasi dengan transparansi mutlak dan kepatuhan ketat terhadap hukum Indonesia.' },
              { icon: Clock, title: 'Efisiensi', desc: 'Kami menghargai waktu Anda, mengoptimalkan setiap proses untuk kecepatan maksimum.' },
              { icon: Users, title: 'Berpusat pada Klien', desc: 'Ketenangan pikiran Anda adalah prioritas kami. Kami menawarkan dukungan yang dipersonalisasi untuk setiap klien.' },
              { icon: Award, title: 'Keunggulan', desc: 'Kami berjuang untuk kesempurnaan dalam penanganan dokumen, memastikan nol kesalahan.' },
            ].map((value, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center text-slate-700 mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
