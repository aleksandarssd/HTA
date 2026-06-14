'use client';

import { useRef } from 'react';
import { Plane, Car, Crown, Briefcase, Users, Map, Hotel, Navigation } from 'lucide-react';

const services = [
  {
    icon: Plane,
    title: 'Airport Transfers',
    description: 'Seamless transfers from all major Tunisian airports. Flight monitoring included — we wait if your flight is delayed.',
    highlight: 'Most Popular',
    color: 'from-blue-500/20 to-blue-600/5',
    iconColor: 'text-blue-400',
  },
  {
    icon: Car,
    title: 'Private Taxi Service',
    description: 'Comfortable private rides anytime, anywhere in Tunisia. Available 24/7 with professional licensed drivers.',
    color: 'from-[#C9A84C]/20 to-[#C9A84C]/5',
    iconColor: 'text-[#C9A84C]',
  },
  {
    icon: Hotel,
    title: 'Hotel Transfers',
    description: 'Door-to-door luxury hotel pickups and drop-offs across all Tunisian beach resorts and city hotels.',
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-400',
  },
  {
    icon: Crown,
    title: 'VIP Transportation',
    description: 'Premium luxury vehicles with discreet, professional chauffeurs for VIP clients and high-profile visits.',
    highlight: 'Premium',
    color: 'from-amber-500/20 to-amber-600/5',
    iconColor: 'text-amber-400',
  },
  {
    icon: Briefcase,
    title: 'Business Travel',
    description: 'Reliable corporate transportation with punctuality guaranteed. Invoiced accounts available.',
    color: 'from-green-500/20 to-green-600/5',
    iconColor: 'text-green-400',
  },
  {
    icon: Users,
    title: 'Family Transfers',
    description: 'Safe, spacious vehicles for family groups. Child seats available on request. Stress-free family travel.',
    color: 'from-pink-500/20 to-pink-600/5',
    iconColor: 'text-pink-400',
  },
  {
    icon: Navigation,
    title: 'Long Distance',
    description: 'Cross-country transfers between any cities in Tunisia. Comfortable rides for the longest journeys.',
    color: 'from-cyan-500/20 to-cyan-600/5',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Map,
    title: 'Tunisia Excursions',
    description: 'Guided day trips to the Sahara, Sidi Bou Said, El Jem, Djerba and all of Tunisia\'s iconic destinations.',
    highlight: 'Adventure',
    color: 'from-orange-500/20 to-orange-600/5',
    iconColor: 'text-orange-400',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

export default function Services() {

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-[#0A1628] to-[#112240] min-h-screen flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <Car className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">Our Services</span>
          </div>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            Everything You Need
            <br />
            <span className="text-gold-gradient">Across Tunisia</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className={`relative glass-light rounded-2xl p-6 border border-white/5 overflow-hidden cursor-pointer group text-center flex flex-col items-center justify-center`}
                style={{ background: `linear-gradient(145deg, ${service.color.replace('from-', '').replace('to-', '').split(' ')[0].replace('/20', '/10')}, rgba(17,34,64,0.8))` }}
              >
                {/* Highlight Badge */}
                {service.highlight && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] text-[#0A1628] text-xs font-bold px-3 py-1 rounded-full">
                    {service.highlight}
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-8 mx-auto transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#C9A84C] transition-colors text-center">
                  {service.title}
                </h3>
                <p className="text-[#8892A4] text-sm leading-loose text-center">
                  {service.description}
                </p>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(201, 168, 76, 0.3)' }} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/21642580002?text=Hello!%20I'd%20like%20to%20know%20more%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-bold text-lg"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book Any Service via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
