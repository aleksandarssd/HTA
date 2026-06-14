'use client';

import { useState, useEffect } from 'react';
import { Phone, Menu, X, Car } from 'lucide-react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass shadow-2xl shadow-black/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-1">
            <div
              className="flex items-center gap-3 cursor-pointer group inline-flex"
              onClick={() => scrollTo('#hero')}
            >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C96A] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
              <Car className="w-5 h-5 text-[#0A1628]" />
            </div>
            <div>
              <div className="text-white font-bold text-lg leading-none tracking-wide">
                HTA <span className="text-gold-gradient">Taxi</span>
              </div>
              <div className="text-[#8892A4] text-xs tracking-widest uppercase">Tunisia</div>
            </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex flex-none items-center justify-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-[#CBD5E1] hover:text-[#C9A84C] px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-white/5 relative group"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#C9A84C] group-hover:w-6 transition-all duration-300 rounded-full" />
              </button>
            ))}
          </div>

          {/* CTA + Mobile Menu */}
          <div className="flex-1 flex items-center justify-end gap-4">
            <a
              href="tel:+21642580002"
              className="hidden sm:flex items-center gap-2 bg-[#C9A84C] text-[#0A1628] px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:bg-[#E8C96A] hover:shadow-lg hover:shadow-[#C9A84C]/30 hover:scale-102"
            >
              <Phone className="w-4 h-4" />
              <span>+216 42 580 002</span>
            </a>
            <a
              href="https://wa.me/21642580002"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 btn-whatsapp text-white px-5 py-2.5 rounded-full text-sm font-bold hover:scale-102"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <>
        {menuOpen && (
          <div
            className="fixed inset-0 z-40 glass pt-24 px-6 pb-10 flex flex-col lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-center text-white text-xl font-medium py-4 border-b border-white/10 hover:text-[#C9A84C] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4">
              <a
                href="tel:+21642580002"
                className="btn-gold text-center py-4 rounded-xl text-lg font-bold"
              >
                📞 +216 42 580 002
              </a>
              <a
                href="https://wa.me/21642580002"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-center py-4 rounded-xl text-white text-lg font-bold"
              >
                💬 WhatsApp Booking
              </a>
            </div>
          </div>
        )}
      </>
    </>
  );
}
