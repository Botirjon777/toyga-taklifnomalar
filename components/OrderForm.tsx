'use client';

import { useState } from 'react';

export default function OrderForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [botUrl, setBotUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        setBotUrl(result.botUrl || 'https://t.me/WeddingInviteBot');
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="order" className="py-24 bg-ivory scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12 animate-fade-in">
          <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto text-white text-4xl shadow-2xl animate-bounce">
            ✓
          </div>
          <h2 className="text-5xl font-serif font-bold text-deep-blue">Buyurtmangiz Qabul Qilindi!</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Siz bilan tez orada bog'lanamiz. Buyurtma holatini kuzatib borish uchun bizning Telegram botimizga o'ting.
          </p>
          <a 
            href={botUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-deep-blue text-white px-12 py-5 rounded-full text-lg font-bold tracking-widest hover:bg-gold transition-all shadow-2xl hover:scale-105 active:scale-95"
          >
            TELEGRAM BOTGA O'TISH
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-24 bg-ivory relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-deep-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-4xl shadow-2xl p-12 md:p-20 border border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-deep-blue mb-6">Sanangizni Band Qiling</h2>
            <p className="text-xl text-gray-600 font-light">
              Ma'lumotlarni to'ldiring va biz siz uchun mukammal taklifnoma yaratamiz.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">Kuyov Ismi</label>
                <input
                  required
                  name="groomName"
                  type="text"
                  placeholder="Masalan: Jamshid"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">Kelin Ismi</label>
                <input
                  required
                  name="brideName"
                  type="text"
                  placeholder="Masalan: Shahlo"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">To'y Sanasi</label>
                <input
                  required
                  name="date"
                  type="date"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">Tanlangan Shablon</label>
                <select
                  name="template"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none appearance-none"
                >
                  <option value="simple">Nafis Soddalik (Simple)</option>
                  <option value="creative">Ijodiy Ruh (Creative)</option>
                  <option value="premium">Premium Hashamat (Premium)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">Telefon Raqami</label>
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">Telegram Username</label>
                <input
                  required
                  name="telegram"
                  type="text"
                  placeholder="@username"
                  className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-gold ml-1">To'yxona Manzili</label>
              <textarea
                name="location"
                rows={3}
                placeholder="Restoran nomi va shahri..."
                className="w-full bg-gray-50 border-none rounded-2xl p-5 text-deep-blue focus:ring-2 focus:ring-gold transition-all outline-none resize-none"
              ></textarea>
            </div>

            <button
              disabled={status === 'loading'}
              type="submit"
              className="w-full bg-deep-blue text-white py-6 rounded-2xl text-lg font-bold tracking-[0.2em] shadow-2xl hover:bg-gold transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group uppercase"
            >
              {status === 'loading' ? 'Yuborilmoqda...' : 'Buyurtma Berish'}
              <span className="inline-block ml-3 transition-transform group-hover:translate-x-2">→</span>
            </button>

            {status === 'error' && (
              <p className="text-red-500 text-center font-bold animate-pulse">
                Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
