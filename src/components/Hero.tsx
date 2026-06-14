'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Star, Plane, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Travelers', icon: '😊' },
  { value: 24, suffix: '/7', label: 'Service Available', icon: '🕐' },
  { value: 5, suffix: '★', label: 'Star Rated', icon: '⭐' },
  { value: 8, suffix: '+', label: 'Airports Covered', icon: '✈️' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Hero() {
  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg-v3.png"
          alt="HTA Taxi Tunisia - Premium Airport Transfer"
          fill
          className="object-cover object-[center_30%]"
          priority
          quality={90}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />
      </div>

      {/* Route line decoration (static) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <svg className="w-full h-full opacity-10" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M 100 500 Q 400 200 700 450 Q 1000 700 1350 300"
            stroke="#C9A84C"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8 4"
          />
          <circle cx="100" cy="500" r="5" fill="#C9A84C" />
          <circle cx="700" cy="450" r="5" fill="#C9A84C" />
          <circle cx="1350" cy="300" r="5" fill="#C9A84C" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32 flex flex-col items-center justify-center">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center justify-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-10 border border-[#C9A84C]/30">
            <MapPin className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#CBD5E1] text-sm font-medium">Sousse, Tunisia · 24/7 Service</span>
            <span className="w-2 h-2 rounded-full bg-green-400" />
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-10 text-center">
            Premium Private <span className="text-gold-gradient">Transfers</span> in Tunisia
          </h1>

          {/* Subheadline */}
          <p className="text-[#CBD5E1] text-lg sm:text-xl leading-loose mb-10 max-w-xl mx-auto text-center">
            Reliable Airport Transfers, Private Chauffeur Services &amp; Exclusive
            Excursions Across Tunisia. Fixed Prices · No Hidden Fees · Professional Drivers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-8 mb-20 justify-center items-center w-full">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-gold px-8 py-4 rounded-xl text-[#0A1628] font-bold text-lg text-center inline-flex items-center justify-center gap-3 shadow-xl shadow-[#C9A84C]/20"
            >
              <MapPin className="w-5 h-5" />
              Book Your Transfer
            </a>
            <a
              href="https://wa.me/21642580002?text=Hello!%20I'd%20like%20to%20book%20a%20transfer%20in%20Tunisia."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-8 py-4 rounded-xl text-white font-bold text-lg text-center inline-flex items-center justify-center gap-3 shadow-xl shadow-green-900/30"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Booking
            </a>
          </div>

          {/* Stats */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass rounded-xl p-4 text-center border border-white/5"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-[#C9A84C] font-display">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[#8892A4] text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/60 hover:text-[#C9A84C] transition-colors"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <ChevronDown className="w-6 h-6" />
        </div>
      </button>
    </section>
  );
}
