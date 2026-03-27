import { WeddingData } from '@/types/wedding';
import Image from 'next/image';

interface TemplateProps {
  data: WeddingData;
}

export default function SimpleTemplate({ data }: TemplateProps) {
  return (
    <div className="min-h-screen bg-ivory text-deep-blue font-serif selection:bg-gold/20">
      {/* Decorative Border */}
      <div className="fixed inset-8 border border-gold/20 pointer-events-none z-50 hidden md:block" />

      <main className="max-w-4xl mx-auto px-6 py-24 md:py-40 flex flex-col items-center text-center space-y-20">
        <header className="space-y-8 animate-fade-in">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-12 bg-gold/40" />
            <p className="uppercase tracking-[0.5em] text-xs font-bold text-gold">Tashrif Buyuring</p>
            <div className="h-px w-12 bg-gold/40" />
          </div>
          <h1 className="text-7xl md:text-9xl font-bold leading-tight tracking-tighter">
            {data.groomName} <br />
            <span className="text-4xl md:text-5xl font-light italic text-gold">&</span> <br />
            {data.brideName}
          </h1>
          <p className="text-xl md:text-2xl font-light italic text-deep-blue/60 max-w-lg mx-auto">
            "Biz quvonchli kunimizni siz bilan birga nishonlashdan baxtiyormiz."
          </p>
        </header>

        <section className="relative w-full aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] group">
          <Image
            src={data.pictures?.[0] || '/hero.png'}
            alt="Juftlik"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-deep-blue/40 to-transparent" />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full pt-12 border-t border-gold/10">
          <div className="space-y-4">
            <h3 className="uppercase tracking-widest text-xs font-bold text-gold">Sana</h3>
            <p className="text-3xl font-light">{data.date}</p>
          </div>
          <div className="space-y-4">
            <h3 className="uppercase tracking-widest text-xs font-bold text-gold">Manzil</h3>
            <p className="text-xl font-light leading-relaxed">{data.location}</p>
          </div>
          <div className="space-y-4">
            <h3 className="uppercase tracking-widest text-xs font-bold text-gold">Vaqt</h3>
            <p className="text-3xl font-light">18:00</p>
          </div>
        </section>

        <section className="py-20 space-y-12">
            <div className="flex flex-col items-center space-y-6">
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                    <span className="text-gold text-xl">♥</span>
                </div>
                <h2 className="text-4xl font-bold">Bizning Hikoyamiz</h2>
                <p className="text-xl font-light leading-relaxed text-deep-blue/80 max-w-2xl">
                    {data.description || "Taqdir bizni uchrashtirdi, sevgi esa birlashtirdi. Endi esa hayotimizning yangi sahifasini siz azizlar bilan boshlamoqchimiz."}
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(data.pictures?.slice(1) || []).map((pic, i) => (
                    <div key={i} className="aspect-square relative rounded-2xl overflow-hidden shadow-xl hover:-translate-y-2 transition-transform">
                         <Image src={pic} alt={`Gallery ${i}`} fill className="object-cover" />
                    </div>
                ))}
            </div>
        </section>

        <footer className="pt-20 border-t border-gold/20 w-full space-y-8">
          <p className="text-2xl italic font-light">Mehmonimiz bo'ling!</p>
          <button className="bg-deep-blue text-white px-12 py-4 rounded-full font-sans font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-2xl">
            RSVP Yuborish
          </button>
        </footer>
      </main>
    </div>
  );
}
