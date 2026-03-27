import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const templates = [
  {
    id: 'simple',
    name: 'Nafis Soddalik',
    description: 'Zamonaviy juftliklar uchun minimalist joziba. Oq bo\'shliq va nafis shriftlarga urg\'u beradi.',
    image: '/simple-preview.png',
    price: '490,000 UZS'
  },
  {
    id: 'creative',
    name: 'Ijodiy Ruh',
    description: 'Noyob maketlar, qiziqarli ranglar va badiiy bezaklar bilan ajralib turadigan dizayn.',
    image: '/creative-preview.png',
    price: '790,000 UZS'
  },
  {
    id: 'premium',
    name: 'Premium Hashamat',
    description: 'Parallaks effektlar, kinematografik tasvirlar va yuqori darajadagi dizayn tajribasi.',
    image: '/premium-preview.png',
    price: '1,490,000 UZS'
  }
];

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <Navbar />
      
      <header className="pt-40 pb-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-6xl font-serif font-black text-deep-blue mb-6">Bizning Shablonlarimiz</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
                Sizning maxsus kuningiz uchun saralangan eksklyuziv dizaynlarimizni o'rganing va ularni jonli ko'ring.
            </p>
        </div>
      </header>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                {templates.map((template) => (
                    <div key={template.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-gold/10 border border-gray-100/50">
                        <div className="relative h-80 overflow-hidden">
                            <Image
                                src={template.image}
                                alt={template.name}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-deep-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="p-10 space-y-6">
                            <div className="flex justify-between items-start">
                                <h2 className="text-3xl font-serif font-bold text-deep-blue">{template.name}</h2>
                                <span className="bg-gold/10 text-gold px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{template.id}</span>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed">
                                {template.description}
                            </p>
                            <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                                <span className="text-xl font-bold text-deep-blue">{template.price}</span>
                                <Link 
                                    href={`/templates/${template.id}`}
                                    className="bg-deep-blue text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-gold transition-all shadow-lg hover:shadow-gold/30"
                                >
                                    Ko'rib Chiqish
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <footer className="bg-deep-blue text-ivory py-12 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-serif text-2xl mb-4 font-bold">WeddingInvite</p>
          <p className="text-gray-400 font-light">&copy; 2026 Crafted with love by Antigravity</p>
        </div>
      </footer>
    </main>
  );
}
