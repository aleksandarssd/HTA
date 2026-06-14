'use client';

import { Car, Phone, Mail, MapPin, Share2, Camera } from 'lucide-react';

const links = {
  services: [
    'Airport Transfers',
    'Private Taxi',
    'Hotel Transfers',
    'VIP Transportation',
    'Business Travel',
    'Family Transfers',
    'Tunisia Excursions',
  ],
  destinations: [
    'Sousse',
    'Monastir Airport',
    'Hammamet',
    'Tunis',
    'Sidi Bou Said',
    'Kairouan',
    'Djerba',
    'Sahara Desert',
  ],
  quickLinks: [
    { label: 'About Us', href: '#why-us' },
    { label: 'Book a Transfer', href: '#contact' },
    { label: 'Our Fleet', href: '#fleet' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
};

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060f1e] border-t border-white/5">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-[#C9A84C]/20 via-[#C9A84C]/10 to-[#C9A84C]/20 border-b border-[#C9A84C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">Ready to Book Your Transfer?</h3>
            <p className="text-[#8892A4] mt-1">24/7 availability · Fixed prices · Instant confirmation</p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <a
              href="https://wa.me/21642580002"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-6 py-3 rounded-xl text-white font-bold text-sm flex items-center gap-2"
            >
              💬 WhatsApp Booking
            </a>
            <a
              href="tel:+21642580002"
              className="btn-gold px-6 py-3 rounded-xl text-[#0A1628] font-bold text-sm flex items-center gap-2"
            >
              📞 Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {/* Company Info */}
          <div className="lg:col-span-1 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C96A] flex items-center justify-center">
                <Car className="w-5 h-5 text-[#0A1628]" />
              </div>
              <div className="text-center">
                <div className="text-white font-bold text-lg leading-none">
                  HTA <span className="text-gold-gradient">Taxi</span>
                </div>
                <div className="text-[#8892A4] text-xs tracking-widest uppercase">Tunisia</div>
              </div>
            </div>
            <p className="text-[#8892A4] text-sm leading-relaxed mb-6 text-center">
              Tunisia&apos;s premium private transfer company. Professional drivers, luxury vehicles,
              fixed prices, and unforgettable experiences since 2015.
            </p>
            <div className="space-y-3 flex flex-col items-center">
              <a href="tel:+21642580002" className="flex items-center justify-center gap-3 text-[#CBD5E1] hover:text-[#C9A84C] transition-colors text-sm w-full">
                <Phone className="w-4 h-4 text-[#C9A84C]" />
                +216 42 580 002
              </a>
              <a href="mailto:contact@hta-taxi-tunisia.com" className="flex items-center justify-center gap-3 text-[#CBD5E1] hover:text-[#C9A84C] transition-colors text-sm w-full">
                <Mail className="w-4 h-4 text-[#C9A84C]" />
                contact@hta-taxi-tunisia.com
              </a>
              <div className="flex items-center justify-center gap-3 text-[#CBD5E1] text-sm w-full">
                <MapPin className="w-4 h-4 text-[#C9A84C]" />
                Sousse, Tunisia
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6 justify-center">
              <a
                href="https://wa.me/21642580002"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-[#8892A4] hover:text-[#C9A84C] hover:border-[#C9A84C]/30 border border-white/5 transition-all"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 glass rounded-lg flex items-center justify-center text-[#8892A4] hover:text-[#C9A84C] hover:border-[#C9A84C]/30 border border-white/5 transition-all" title="Facebook">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 glass rounded-lg flex items-center justify-center text-[#8892A4] hover:text-[#C9A84C] hover:border-[#C9A84C]/30 border border-white/5 transition-all" title="Instagram">
                <Camera className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider text-center">Quick Links</h4>
            <ul className="space-y-3 text-center">
              {links.quickLinks.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#8892A4] hover:text-[#C9A84C] transition-colors text-sm flex items-center justify-center gap-2 group w-full"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col items-center">
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider text-center">Our Services</h4>
            <ul className="space-y-3 text-center">
              {links.services.map((service, i) => (
                <li key={i}>
                  <a
                    href="https://wa.me/21642580002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8892A4] hover:text-[#C9A84C] transition-colors text-sm flex items-center justify-center gap-2 group w-full"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="flex flex-col items-center">
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider text-center">Top Destinations</h4>
            <ul className="space-y-3 text-center">
              {links.destinations.map((dest, i) => (
                <li key={i}>
                  <a
                    href={`https://wa.me/21642580002?text=Hello!%20I%20need%20a%20transfer%20to%20${encodeURIComponent(dest)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8892A4] hover:text-[#C9A84C] transition-colors text-sm flex items-center justify-center gap-2 group w-full"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors" />
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-[#8892A4]">
            © {new Date().getFullYear()} HTA Taxi Tunisia. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-[#8892A4]">
            <span>🇹🇳</span>
            <span>Premium Private Transfer Service — Sousse, Tunisia</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[#8892A4] hover:text-[#C9A84C] transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#8892A4] hover:text-[#C9A84C] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
