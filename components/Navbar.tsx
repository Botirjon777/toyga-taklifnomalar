'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-serif font-black tracking-tighter text-deep-blue">
              Wedding<span className="text-gold">Invite</span>
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-10">
            <Link href="/templates" className="text-gray-600 hover:text-gold px-3 py-2 text-sm font-semibold tracking-wide transition-colors uppercase">Shablonlar</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gold px-3 py-2 text-sm font-semibold tracking-wide transition-colors uppercase">Narxlar</Link>
            <Link href="#order" className="bg-deep-blue text-white hover:bg-gold px-8 py-3 rounded-full text-sm font-bold tracking-widest transition-all shadow-lg hover:shadow-gold/20 uppercase">
              Taklifnoma Yaratish
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
