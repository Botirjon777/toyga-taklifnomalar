import { WeddingData } from '@/types/wedding';
import Image from 'next/image';

interface TemplateProps {
  data: WeddingData;
}

export default function PremiumTemplate({ data }: TemplateProps) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold/30 selection:text-white font-sans overflow-x-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 animate-pulse-slow">
          <Image
            src={data.pictures?.[0] || '/hero.png'}
            alt="Premium Hero"
            fill
            className="object-cover opacity-50 scale-110"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black z-1" />
        
        <div className="relative z-10 text-center space-y-12 max-w-5xl px-6">
          <div className="flex flex-col items-center space-y-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full border border-gold/50 flex items-center justify-center backdrop-blur-md">
                <span className="text-gold text-2xl">V</span>
              </div>
              <p className="text-gold tracking-[0.6em] uppercase text-xs font-black">Taklifnoma &bull; 2026</p>
          </div>
          
          <h1 className="text-7xl md:text-[9rem] font-serif font-black leading-[0.9] tracking-tighter">
            {data.groomName} <br />
            <span className="text-3xl md:text-5xl font-light italic text-gold relative -top-4 md:-top-8">&</span> <br />
            {data.brideName}
          </h1>

          <div className="flex flex-col items-center space-y-4 pt-12">
            <p className="text-2xl md:text-3xl font-light tracking-[0.3em] font-serif uppercase">
                {data.date.replace(/-/g, ' . ')}
            </p>
            <div className="h-px w-32 bg-linear-to-r from-transparent via-gold/50 to-transparent" />
            <p className="text-lg md:text-xl text-gold italic font-serif">{data.location}</p>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50">
            <div className="w-px h-24 bg-linear-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Parallax Content Section */}
      <section className="relative py-60 px-6">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
            <div className="sticky top-0 h-screen flex items-center justify-center">
                <h2 className="text-[20vw] font-serif font-black text-white/5 whitespace-nowrap select-none">LOVE STORY</h2>
            </div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                <div className="relative group">
                    <div className="absolute -inset-10 bg-gold/10 rounded-[4rem] blur-3xl group-hover:bg-gold/20 transition-all duration-1000" />
                    <div className="relative h-[700px] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl">
                        <Image
                            src={data.pictures?.[1] || '/simple-preview.png'}
                            alt="Story"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </div>
                </div>
                
                <div className="space-y-12">
                    <h2 className="text-6xl md:text-8xl font-serif font-bold italic leading-tight">Bizning <br/> Go'zal <br/> Hikoyamiz</h2>
                    <p className="text-2xl font-light leading-relaxed text-gray-400">
                        {data.description || "Taqdirning mo'jizasi bizni uchrashtirdi. Biz bu go'zal sayohatni birgalikda, qo'l-qo'l berib davom ettirishga va'da berdik. Ushbu quvonchli lahzalarda sizning ishtirokingiz biz uchun katta sharaftir."}
                    </p>
                    <div className="grid grid-cols-2 gap-8">
                        <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:border-gold/30 transition-all group">
                            <p className="text-gold text-xs uppercase tracking-widest mb-4 font-black">Sana</p>
                            <p className="text-3xl font-serif">{data.date}</p>
                        </div>
                        <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:border-gold/30 transition-all group">
                            <p className="text-gold text-xs uppercase tracking-widest mb-4 font-black">Vaqt</p>
                            <p className="text-3xl font-serif">19:00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Floating Gallery */}
      <section className="py-40 bg-white text-black">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 relative h-[600px] rounded-4xl overflow-hidden shadow-2xl">
                <Image src={data.pictures?.[0] || '/hero.png'} alt="Gallery" fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-between py-12">
                <div className="space-y-8">
                    <h3 className="text-6xl font-serif italic font-bold">Lazzatli <br/> Lahzalar</h3>
                    <p className="text-xl font-light text-gray-600">Har bir surat ortida bir dunyo mehr va quvonch yashiringan.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-square relative rounded-2xl overflow-hidden border border-gray-100">
                        <Image src={data.pictures?.[1] || '/simple-preview.png'} alt="Thumb" fill className="object-cover" />
                    </div>
                    <div className="aspect-square relative rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center bg-gray-50 uppercase text-[10px] font-black tracking-widest text-gold">
                        + 12 Rasm
                    </div>
                </div>
            </div>
          </div>
      </section>

      {/* Final Call */}
      <section className="py-60 relative flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
             <Image src={data.pictures?.[0] || '/hero.png'} alt="End" fill className="object-cover opacity-20 brightness-50" />
        </div>
        <div className="relative z-10 space-y-12">
            <h3 className="text-6xl md:text-9xl font-serif font-black animate-fade-in italic">Sizni Kutamiz!</h3>
            <p className="text-2xl font-light tracking-widest opacity-80 uppercase">Ushbu kunni unutilmas qilaylik</p>
            <button className="bg-gold text-white px-20 py-6 rounded-full text-xl font-black uppercase tracking-[0.4em] shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:bg-white hover:text-black transition-all transform hover:scale-110 active:scale-95">
                RSVP
            </button>
        </div>
      </section>
    </div>
  );
}
