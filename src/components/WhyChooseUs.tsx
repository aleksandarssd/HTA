'use client';

import { CheckCircle2, Shield, Clock, Star, DollarSign, Headphones, Map, Globe, Baby } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Professional Drivers',
    description: 'All drivers are licensed, background-checked, and professionally trained for premium service.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Clock,
    title: 'Flight Monitoring',
    description: 'We track your flight in real-time. If delayed, your driver adjusts automatically — no extra charge.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: DollarSign,
    title: 'Fixed Transparent Prices',
    description: 'The price you see is the price you pay. No hidden fees, no meter, no surprises ever.',
    color: 'text-[#C9A84C]',
    bg: 'bg-[#C9A84C]/10',
  },
  {
    icon: Star,
    title: 'Comfort & Luxury',
    description: 'Modern premium vehicles with air conditioning, Wi-Fi, bottled water, and professional presentation.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support via WhatsApp, phone, and email in 4 languages.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: Globe,
    title: 'Multilingual Drivers',
    description: 'Our drivers speak English, French, German, and Arabic for seamless international communication.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: Map,
    title: 'Local Expertise',
    description: 'Our drivers are local experts who know every road, shortcut, and hidden gem across Tunisia.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
  {
    icon: Baby,
    title: 'Safe Family Travel',
    description: 'Child seats, spacious vehicles, and extra care for families traveling with young children.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
];

const trustPoints = [
  '10,000+ satisfied customers',
  '5-star rated on Google & TripAdvisor',
  'Serving Tunisia since 2015',
  'Licensed & fully insured',
  'Monastir Airport specialists',
  'No prepayment required',
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-gradient-to-b from-[#112240] to-[#0A1628] relative overflow-hidden min-h-screen flex items-center justify-center w-full">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <Star className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">Why Choose HTA</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            Tunisia&apos;s Most Trusted
            <br />
            <span className="text-gold-gradient">Transfer Company</span>
          </h2>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="glass-light rounded-2xl p-6 border border-white/5 group text-center flex flex-col items-center justify-center"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-8 mx-auto transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-white font-bold mb-2 group-hover:text-[#C9A84C] transition-colors text-center">
                  {feature.title}
                </h3>
                <p className="text-[#8892A4] text-sm leading-loose text-center">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Banner */}
        <div
          className="glass rounded-2xl border border-[#C9A84C]/20 p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trustPoints.map((point, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-3 text-center"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C9A84C] flex-shrink-0" />
                <span className="text-[#CBD5E1] font-medium text-center">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
