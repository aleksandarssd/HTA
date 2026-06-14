'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';

const destinations = [
  {
    name: 'Sousse',
    description: 'Pearl of the Sahel — stunning medina, beaches & vibrant city life',
    image: '/sousse.jpg',
    tag: 'Home Base',
    distance: '0 km',
  },
  {
    name: 'Hammamet',
    description: 'Famous beach resort with pristine white sands and crystal-clear waters',
    image: '/hammamet.jpg',
    tag: 'Beach Resort',
    distance: '80 km',
  },
  {
    name: 'Tunis',
    description: 'The vibrant capital — ancient medina meets modern cosmopolitan city',
    image: '/tunis.jpg',
    tag: 'Capital City',
    distance: '140 km',
  },
  {
    name: 'Sidi Bou Said',
    description: 'Iconic blue & white village perched on a cliff above the Mediterranean',
    image: '/sidi-bou-said.jpg',
    tag: 'Must See',
    distance: '150 km',
  },
  {
    name: 'Kairouan',
    description: 'The holy city — UNESCO-listed Great Mosque & ancient Islamic heritage',
    image: '/kairouan.jpg',
    tag: 'UNESCO Site',
    distance: '60 km',
  },
  {
    name: 'El Jem',
    description: 'Majestic Roman amphitheater — one of Africa\'s greatest ancient monuments',
    image: '/el-jem.jpg',
    tag: 'Ancient Rome',
    distance: '75 km',
  },
  {
    name: 'Djerba',
    description: 'Island paradise with white villages, peaceful beaches & rich culture',
    image: '/djerba.jpg',
    tag: 'Island Escape',
    distance: '280 km',
  },
  {
    name: 'Sahara & Tozeur',
    description: 'Experience the golden dunes of the Sahara Desert — a once-in-a-lifetime journey',
    image: '/sahara.jpg',
    tag: 'Desert Adventure',
    distance: '380 km',
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="section-padding bg-[#0d1e3a] relative overflow-hidden min-h-screen flex items-center justify-center">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <MapPin className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">Popular Destinations</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            Discover Tunisia&apos;s
            <br />
            <span className="text-gold-gradient">Most Beautiful Places</span>
          </h2>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {destinations.map((dest, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden cursor-pointer text-center"
              style={{ minHeight: '300px' }}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={dest.image}
                  alt={`${dest.name} Tunisia - Private Transfer`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/40 to-transparent group-hover:via-[#0A1628]/20 transition-all duration-500" />

              {/* Tag */}
              <div className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs font-semibold text-[#C9A84C] border border-[#C9A84C]/30">
                {dest.tag}
              </div>

              {/* Distance badge */}
              <div className="absolute top-4 right-4 glass rounded-full px-3 py-1 text-xs font-medium text-white/70">
                {dest.distance}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col items-center justify-center text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#C9A84C]" />
                  <h3 className="text-white font-bold text-xl">{dest.name}</h3>
                </div>
                <p className="text-[#CBD5E1] text-sm mb-8 leading-loose text-center">
                  {dest.description}
                </p>
                <a
                  href={`https://wa.me/21642580002?text=Hello!%20I'd%20like%20to%20book%20a%20transfer%20to%20${encodeURIComponent(dest.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-[#C9A84C] text-sm font-semibold transition-all duration-300 hover:text-[#E8C96A]"
                  onClick={(e) => e.stopPropagation()}
                >
                  Book Transfer
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/40 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-12"
        >
          <p className="text-[#8892A4] mb-8">Not seeing your destination?</p>
          <a
            href="https://wa.me/21642580002?text=Hello!%20I%20need%20a%20custom%20transfer%20in%20Tunisia."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-3 px-8 py-4 rounded-xl text-[#0A1628] font-bold text-lg"
          >
            <MapPin className="w-5 h-5" />
            Request a Custom Route
          </a>
        </div>
      </div>
    </section>
  );
}
