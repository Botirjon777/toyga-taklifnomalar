import { WeddingData } from '@/types/wedding';
import Image from 'next/image';

interface TemplateProps {
  data: WeddingData;
}

export default function CreativeTemplate({ data }: TemplateProps) {
  return (
    <div className="min-h-screen bg-soft-pink text-deep-blue font-sans selection:bg-deep-blue/10 selection:text-white">
      {/* Abstract Background Shapes */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white/40 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gold/20 rounded-full blur-3xl" />
      </div>

      <main className="relative z-10">
        {/* Intro Screen */}
        <section className="h-screen flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-12 animate-fade-in">
              <span className="px-6 py-2 border border-deep-blue/20 rounded-full text-xs font-black uppercase tracking-[0.4em]">
                Taklifnoma
              </span>
          </div>
          <h1 className="text-8xl md:text-[12rem] font-serif font-black leading-none tracking-tighter mb-12">
            {data.groomName} <br />
            <span className="text-5xl md:text-7xl align-middle italic text-gold">&</span> <br />
            {data.brideName}
          </h1>
          <p className="text-2xl font-light tracking-[0.2em] uppercase">
            {data.date.replace(/-/g, '.')}
          </p>
          
          <div className="absolute bottom-12 flex flex-col items-center animate-bounce">
              <p className="text-[10px] font-black uppercase tracking-widest mb-4">Pastga tushing</p>
              <div className="w-px h-12 bg-deep-blue/30" />
          </div>
        </section>

        {/* Story Section */}
        <section className="py-40 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative aspect-3/4 rounded-[3rem] overflow-hidden shadow-2xl skew-y-3 group hover:skew-y-0 transition-transform duration-700">
                <Image
                    src={data.pictures?.[0] || '/hero.png'}
                    alt="Couple"
                    fill
                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
            </div>
            <div className="space-y-12">
                <h2 className="text-6xl md:text-8xl font-serif font-bold italic">Bizning <br/> sarguzashtimiz</h2>
                <p className="text-2xl font-light leading-relaxed text-deep-blue/70">
                    {data.description || "Har bir uchrashuvimiz bir bayram, har bir kunimiz bir hikoya. Biz bu hayot yo'lini birgalikda bosib o'tishga qaror qildik."}
                </p>
                <div className="flex space-x-4">
                    <div className="flex-1 bg-white/50 backdrop-blur-md p-8 rounded-3xl border border-white/50">
                        <p className="text-xs font-black uppercase tracking-widest text-gold mb-2">Qachon</p>
                        <p className="text-2xl font-bold">{data.date}</p>
                    </div>
                    <div className="flex-1 bg-white/50 backdrop-blur-md p-8 rounded-3xl border border-white/50">
                        <p className="text-xs font-black uppercase tracking-widest text-gold mb-2">Qayerda</p>
                        <p className="text-2xl font-bold">{data.location.split(',')[0]}</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-40 bg-deep-blue text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-20 flex justify-between items-end">
                <h2 className="text-6xl font-serif font-black italic">Lahzalar</h2>
                <p className="text-soft-pink/60 uppercase tracking-widest font-black text-xs">Galereya &bull; 2026</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
                {(data.pictures || []).map((pic, i) => (
                    <div key={i} className={`relative aspect-square rounded-2xl overflow-hidden transition-all duration-500 hover:scale-95 ${i % 2 === 0 ? 'mt-12' : 'mb-12'}`}>
                        <Image src={pic} alt={`Pic ${i}`} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                ))}
            </div>
        </section>

        {/* Invite Footer */}
        <section className="py-40 text-center px-6">
            <h3 className="text-5xl md:text-7xl font-serif font-black mb-12 italic">Sizni intizorlik <br/> bilan kutamiz!</h3>
            <button className="bg-deep-blue text-white px-16 py-6 rounded-full text-xl font-black uppercase tracking-[0.3em] hover:bg-gold transition-all shadow-2xl active:scale-95">
                Tasdiqlash
            </button>
        </section>
      </main>
    </div>
  );
}
