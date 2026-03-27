import Image from 'next/image';

const templates = [
  {
    id: 'simple',
    name: 'Nafis Soddalik',
    description: 'Zamonaviy juftliklar uchun minimalist joziba.',
    image: '/simple-preview.png',
    price: '490,000'
  },
  {
    id: 'premium',
    name: 'Premium Hashamat',
    description: 'Parallaks va video bilan kinematografik tajriba.',
    image: '/premium-preview.png',
    price: '1,490,000'
  },
  {
    id: 'creative',
    name: 'Ijodiy Ruh',
    description: 'Noyob maketlar va badiiy bezaklar.',
    image: '/simple-preview.png',
    price: '790,000'
  }
];

export default function TemplateShowcase() {
  return (
    <section id="templates" className="py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif font-bold text-deep-blue mb-6">Bizning Shablonlarimiz</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Sizning maxsus kuningiz uchun saralangan eksklyuziv dizaynlarimizdan birini tanlang.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {templates.map((template) => (
            <div key={template.id} className="group relative">
              <div className="relative h-[450px] w-full overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:shadow-gold/10">
                <Image
                  src={template.image}
                  alt={template.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-deep-blue/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-3xl font-serif font-bold mb-2">{template.name}</h3>
                  <p className="text-gray-200 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{template.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gold">{template.price} UZS</span>
                    <a href="#order" className="bg-white text-deep-blue px-6 py-2 rounded-full text-sm font-bold hover:bg-gold hover:text-white transition-all">Tanlash</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
