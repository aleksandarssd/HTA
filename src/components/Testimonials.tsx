'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    country: 'United Kingdom',
    flag: '🇬🇧',
    rating: 5,
    text: 'Absolutely fantastic service! Our driver was waiting at Monastir airport with a nameplate, helped with all our luggage, and the Mercedes was spotless. The whole family felt safe and comfortable. Will definitely book again for our next Tunisia trip!',
    avatar: '👩‍🦱',
    service: 'Airport Transfer',
  },
  {
    name: 'Klaus Müller',
    country: 'Germany',
    flag: '🇩🇪',
    rating: 5,
    text: 'Perfekter Service! Der Fahrer sprach fließend Deutsch und kannte Tunesien sehr gut. Die Fahrt zum Sahara-Ausflug war unvergesslich. Festpreise ohne Überraschungen — genau wie versprochen. Sehr empfehlenswert!',
    avatar: '👨‍💼',
    service: 'Sahara Excursion',
  },
  {
    name: 'Marie Dubois',
    country: 'France',
    flag: '🇫🇷',
    rating: 5,
    text: 'Service impeccable du début à la fin. Notre chauffeur était ponctuel, professionnel et très agréable. La voiture était luxueuse et propre. Le prix fixe nous a rassurés. Je recommande HTA Taxi à tous mes amis voyageant en Tunisie!',
    avatar: '👩‍🦳',
    service: 'Hotel Transfer',
  },
  {
    name: 'James Thompson',
    country: 'United States',
    flag: '🇺🇸',
    rating: 5,
    text: 'We booked HTA for our entire 10-day Tunisia tour and it was the best decision we made. Professional drivers, clean cars, and they knew the best spots in each city. The El Jem and Sidi Bou Said trips were breathtaking. 10/10!',
    avatar: '👨‍🦰',
    service: 'Full Tour',
  },
  {
    name: 'Anna Kowalski',
    country: 'Poland',
    flag: '🇵🇱',
    rating: 5,
    text: 'I was traveling alone and felt completely safe with HTA. They responded on WhatsApp within minutes and the booking was so easy. My driver was kind and knowledgeable about Tunisian history. Highly recommend to solo travelers!',
    avatar: '👩',
    service: 'Private Transfer',
  },
  {
    name: 'Ahmed Al-Rashid',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    rating: 5,
    text: 'خدمة ممتازة ومحترفة! السائق كان في الوقت المحدد تمامًا وكانت السيارة نظيفة ومريحة. استمتعنا بجولة رائعة في تونس. شكراً لفريق HTA على الخدمة الرائعة. سنعود بالتأكيد!',
    avatar: '👨‍💼',
    service: 'Family Tour',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding bg-[#0d1e3a] relative overflow-hidden min-h-screen flex items-center justify-center w-full">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-10 left-10 text-[200px] text-[#C9A84C] font-display leading-none select-none">&ldquo;</div>
        <div className="absolute bottom-10 right-10 text-[200px] text-[#C9A84C] font-display leading-none select-none rotate-180">&ldquo;</div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <Star className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">Customer Reviews</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            What Our Travelers
            <br />
            <span className="text-gold-gradient">Say About Us</span>
          </h2>
        </div>

        {/* Main Testimonial */}
        <div className="relative">
          <>
            <div
              key={current}
              className="glass rounded-3xl p-8 sm:p-12 border border-white/5 text-center relative"
            >
              <Quote className="w-12 h-12 text-[#C9A84C]/30 mx-auto mb-10" />

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-10">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-white/90 text-lg sm:text-xl leading-loose mb-8 font-light italic max-w-3xl mx-auto text-center">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex flex-col items-center gap-3">
                <div className="text-5xl">{t.avatar}</div>
                <div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-white font-bold text-lg">{t.name}</span>
                    <span className="text-2xl">{t.flag}</span>
                  </div>
                  <div className="text-[#8892A4] text-sm">{t.country}</div>
                  <div className="inline-block mt-2 bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] text-xs font-semibold px-3 py-1 rounded-full">
                    {t.service}
                  </div>
                </div>
              </div>
            </div>
          </>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? 'w-8 h-2 bg-[#C9A84C]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mini review cards */}
        <div className="grid grid-cols-3 gap-8 mt-12">
          {testimonials.slice(0, 3).map((review, i) => (
            <div
              key={i}
              className={`glass-light rounded-xl p-4 border cursor-pointer transition-all text-center flex flex-col items-center justify-center ${
                i === current % 3 ? 'border-[#C9A84C]/40' : 'border-white/5'
              }`}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            >
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="w-3 h-3 text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
              <p className="text-[#8892A4] text-xs line-clamp-2 text-center">{review.text}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-sm">{review.flag}</span>
                <span className="text-white text-xs font-medium">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
