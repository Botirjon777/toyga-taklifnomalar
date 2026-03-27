export default function Pricing() {
  const plans = [
    {
      name: 'Asosiy',
      price: '490,000',
      features: ["Nafis Soddalik shabloni", "RSVP kuzatuv", "Raqamli xarita", "Foto galereya (5 ta)"],
      isPopular: false,
    },
    {
      name: 'Hunarmand',
      price: '990,000',
      features: ["Ijodiy Ruh shabloni", "Maxsus ranglar palitrasi", "Musiqiy fon", "Foto galereya (20 ta)", "Premium metadata"],
      isPopular: true,
    },
    {
      name: 'Hashamat',
      price: '1,990,000',
      features: ["Premium Hashamat shabloni", "Video integratsiya", "Parallaks effektlar", "Cheksiz rasmlar", "24/7 qo'llab-quvvatlash"],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif font-bold text-deep-blue mb-6">Investitsiya</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Kuningizni e'lon qilish uchun mukammal rejani tanlang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-12 border transition-all duration-500 ${
                plan.isPopular 
                  ? 'border-gold shadow-2xl scale-105 z-10' 
                  : 'border-gray-100 hover:border-gold/30'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg">
                  Eng Ommabop
                </div>
              )}
              <h3 className="text-3xl font-serif font-bold text-deep-blue mb-4">{plan.name}</h3>
              <div className="mb-10">
                <span className="text-5xl font-bold text-deep-blue">{plan.price}</span>
                <span className="text-gray-500 text-sm"> UZS</span>
              </div>
              <ul className="space-y-6 mb-12">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600 font-light">
                    <svg className="w-6 h-6 text-gold mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#order"
                className={`block text-center py-5 rounded-full font-bold tracking-widest uppercase transition-all ${
                  plan.isPopular 
                    ? 'bg-gold text-white hover:bg-gold/90 shadow-xl hover:shadow-gold/40' 
                    : 'bg-deep-blue text-white hover:bg-deep-blue/90 shadow-xl transition-transform hover:scale-[1.02]'
                }`}
              >
                {plan.name} rejasini tanlash
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
