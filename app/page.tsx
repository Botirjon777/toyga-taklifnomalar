import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TemplateShowcase from '@/components/TemplateShowcase';
import Pricing from '@/components/Pricing';
import OrderForm from '@/components/OrderForm';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <div className="bg-white py-12 text-center overflow-hidden">
        <div className="flex justify-center space-x-12 animate-marquee whitespace-nowrap text-gold/20 font-serif text-4xl italic opacity-50">
          <span>James & Emilia</span>
          <span>•</span>
          <span>Sarah & Thomas</span>
          <span>•</span>
          <span>Luca & Sophia</span>
          <span>•</span>
          <span>Elena & Victor</span>
        </div>
      </div>
      <TemplateShowcase />
      <Pricing />
      <OrderForm />
      
      <footer className="bg-deep-blue text-ivory py-12 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-serif text-2xl mb-4 font-bold">WeddingInvite</p>
          <p className="text-gray-400 font-light">&copy; 2026 Crafted with love by Antigravity</p>
        </div>
      </footer>
    </main>
  );
}
