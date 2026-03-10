'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Hubungi Kami</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Hubungi pakar kami untuk konsultasi gratis atau untuk meminta penawaran kebutuhan perpajakan kendaraan Anda.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Kantor Pusat</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Alamat</p>
                    <p className="text-slate-600 text-sm mt-1">Sudirman Central Business District (SCBD)<br />Jakarta Selatan, 12190<br />Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Telepon / WhatsApp</p>
                    <p className="text-slate-600 text-sm mt-1">+62 21 555 0123<br />+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600 text-sm mt-1">info@nusantaratatax.co.id<br />corporate@nusantaratatax.co.id</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600 shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Jam Operasional</p>
                    <p className="text-slate-600 text-sm mt-1">Senin - Jumat: 08:00 - 17:00 WIB<br />Sabtu: 08:00 - 12:00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Kirimkan Pesan kepada Kami</h2>
              <p className="text-slate-600 mb-8">Isi formulir di bawah ini dan tim kami akan menghubungi Anda kembali dalam waktu 24 jam.</p>
              
              {isSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-900 mb-2">Pesan Berhasil Dikirim!</h3>
                  <p className="text-emerald-700">Terima kasih telah menghubungi Nusantara Tax Services. Kami akan meninjau permintaan Anda dan segera menghubungi Anda.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-700">Nama Lengkap</label>
                      <input required type="text" id="name" className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-slate-700">Perusahaan (Opsional)</label>
                      <input type="text" id="company" className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="PT Example Company" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-700">Alamat Email</label>
                      <input required type="email" id="email" className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-700">Telepon / WhatsApp</label>
                      <input required type="tel" id="phone" className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="+62 812 3456 7890" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-slate-700">Layanan yang Dibutuhkan</label>
                    <select id="service" className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white">
                      <option value="">Pilih layanan...</option>
                      <option value="annual">Perpanjangan Pajak Tahunan</option>
                      <option value="5year">Perpanjangan Plat 5 Tahunan</option>
                      <option value="transfer">Balik Nama (BBN-KB)</option>
                      <option value="mutation">Mutasi Daerah</option>
                      <option value="corporate">Manajemen Armada Perusahaan</option>
                      <option value="other">Pertanyaan Lainnya</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">Pesan / Detail</label>
                    <textarea required id="message" rows={4} className="w-full px-4 py-3 text-base rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none" placeholder="Harap berikan detail tentang kendaraan Anda dan persyaratan spesifik..."></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Mengirim...' : (
                      <>Kirim Pesan <Send size={20} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
