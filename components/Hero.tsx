import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 scale-105 animate-pulse-slow">
        <Image
          src="/hero.png"
          alt="Go'zal to'y sahnasi"
          fill
          className="object-cover brightness-40"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-deep-blue/40 via-transparent to-deep-blue/60 z-1" />
      
      <div className="relative z-10 text-center text-white px-4 max-w-5xl">
        <div className="mb-6 overflow-hidden">
          <span className="inline-block text-gold tracking-[0.4em] uppercase text-sm font-bold mb-4 animate-slide-up">
            Eksklyuziv Raqamli Taklifnomalar
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-[1.1] animate-fade-in">
            Sizning Sevgi Tarixingiz, <br />
            <span className="text-gold italic">Go'zal Tarzda</span> Ulashilgan
          </h1>
        </div>
        <p className="text-xl md:text-2xl mb-12 text-gray-200 font-light max-w-3xl mx-auto leading-relaxed">
          Maxsus kuningiz uchun nafis va moslashuvchan taklifnomalar. 
          Mehmonlaringizda unutilmas birinchi taassurot qoldiring.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#templates" className="group relative bg-gold text-white px-10 py-5 rounded-full text-lg font-bold transition-all overflow-hidden shadow-2xl">
            <span className="relative z-10">Shablonlarni Ko'rish</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a href="#order" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full text-lg font-bold transition-all hover:scale-105">
            Boshlash
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-px h-16 bg-linear-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
