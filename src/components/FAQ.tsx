'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book a taxi in Tunisia?',
    answer: 'Booking is simple! You can reach us via WhatsApp at +216 42 580 002 (fastest), call us directly, or fill out our contact form. We confirm all bookings within minutes and provide full driver details before your travel date.',
  },
  {
    question: 'Do you offer airport transfers from Monastir and Tunis airports?',
    answer: 'Yes! We serve all major Tunisian airports including Monastir Habib Bourguiba Airport (MIR), Tunis-Carthage International (TUN), Djerba-Zarzis Airport (DJE), and Enfidha-Hammamet Airport (NBE). We monitor your flight in real-time and wait at no extra charge if delayed.',
  },
  {
    question: 'Are your prices fixed with no hidden fees?',
    answer: 'Absolutely. All prices are fixed and agreed upfront before your journey. No meter running, no extra charges for traffic, no surprises. What you see on our quote is exactly what you pay — guaranteed.',
  },
  {
    question: 'Can I book a taxi or excursion in advance?',
    answer: 'Yes, and we strongly recommend it! You can book days, weeks, or even months in advance. Early booking guarantees vehicle availability and your preferred transfer time. A confirmation is sent immediately after booking.',
  },
  {
    question: 'Do you provide guided excursions across Tunisia?',
    answer: 'Absolutely! We offer full-day and multi-day excursions to the Sahara Desert, El Jem Roman Amphitheater, Sidi Bou Said, Kairouan, Djerba, Tozeur, Matmata, and many more incredible Tunisian destinations. Our drivers serve as local guides.',
  },
  {
    question: 'What languages do your drivers speak?',
    answer: 'Our professional drivers speak English, French, German, and Arabic fluently. This ensures clear, comfortable communication for all international travelers regardless of their nationality.',
  },
  {
    question: 'Do you provide child seats for families?',
    answer: 'Yes! Child seats and booster seats are available free of charge upon request. Just mention the ages of your children when booking and we\'ll ensure the appropriate seat is ready for your arrival.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash payment (Tunisian Dinar, Euro, USD) upon arrival at your destination. For advance bookings, we can arrange payment via bank transfer. No prepayment is required to confirm your booking.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border border-white/10 rounded-2xl overflow-hidden hover:border-[#C9A84C]/30 transition-colors"
    >
      <button
        id={`faq-${index}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-8 p-6 text-center group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-8">
          <div className="w-8 h-8 rounded-full bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[#C9A84C] text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <span className="text-white font-semibold text-lg group-hover:text-[#C9A84C] transition-colors leading-snug">
            {faq.question}
          </span>
        </div>
        <div
          className="flex-shrink-0"
        >
          <ChevronDown className={`w-5 h-5 transition-colors ${open ? 'text-[#C9A84C]' : 'text-[#8892A4]'}`} />
        </div>
      </button>

      <>
        {open && (
          <div
          >
            <div className="px-6 pb-6 pl-18">
              <div className="pl-12">
                <div className="w-12 h-px bg-[#C9A84C]/30 mb-8" />
                <p className="text-[#8892A4] leading-loose">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        )}
      </>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-gradient-to-b from-[#112240] to-[#0A1628] min-h-screen flex items-center justify-center w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <HelpCircle className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">FAQ</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            Frequently Asked
            <br />
            <span className="text-gold-gradient">Questions</span>
          </h2>
          <p
            className="text-[#8892A4] text-lg"
          >
            Everything you need to know about booking with HTA Taxi Tunisia.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Still have questions */}
        <div
          className="mt-12 glass rounded-2xl p-8 border border-[#C9A84C]/20 text-center animate-fade-in"
        >
          <h3 className="text-white font-bold text-xl mb-2">Still have questions?</h3>
          <p className="text-[#8892A4] mb-10">Our team is available 24/7 to answer any question you have.</p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <a
              href="https://wa.me/21642580002"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-bold"
            >
              💬 Chat on WhatsApp
            </a>
            <a
              href="tel:+21642580002"
              className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[#0A1628] font-bold"
            >
              📞 Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
