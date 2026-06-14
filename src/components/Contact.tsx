'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pickup: '',
    dropoff: '',
    date: '',
    passengers: '1-2',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildWhatsAppMessage = () => {
    return encodeURIComponent(
      `Hello HTA Taxi! I'd like to book a transfer.\n\n` +
      `Name: ${formData.name}\n` +
      `Pickup: ${formData.pickup}\n` +
      `Drop-off: ${formData.dropoff}\n` +
      `Date: ${formData.date}\n` +
      `Passengers: ${formData.passengers}\n` +
      `Contact: ${formData.email || formData.phone}\n` +
      `Message: ${formData.message}`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/21642580002?text=${msg}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section-padding bg-[#0d1e3a] relative overflow-hidden min-h-screen flex items-center justify-center w-full">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 border border-[#C9A84C]/20"
          >
            <Phone className="w-4 h-4 text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">Book Now</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-8 text-center"
          >
            Ready to Travel
            <br />
            <span className="text-gold-gradient">in Style?</span>
          </h2>
          <p className="text-[#8892A4] text-lg max-w-2xl mx-auto text-center"
          >
            Get in touch and we&apos;ll confirm your booking within minutes. Available 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info + WhatsApp CTA */}
          <div
            className="space-y-8"
          >
            {/* WhatsApp Big CTA */}
            <a
              href="https://wa.me/21642580002?text=Hello!%20I'd%20like%20to%20book%20a%20transfer%20in%20Tunisia."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex flex-col sm:flex-row items-center justify-center gap-5 p-6 rounded-2xl text-white w-full group text-center sm:text-center"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 24 24" className="w-10 h-10 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div className="text-center sm:text-center">
                <div className="text-xl font-bold">Chat on WhatsApp</div>
                <div className="text-white/70 text-sm">Fastest response — usually within 5 minutes</div>
                <div className="text-white font-bold mt-1">+216 42 580 002</div>
              </div>
            </a>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Phone & WhatsApp', value: '+216 42 580 002', href: 'tel:+21642580002' },
                { icon: Mail, label: 'Email', value: 'contact@hta-taxi-tunisia.com', href: 'mailto:contact@hta-taxi-tunisia.com' },
                { icon: MapPin, label: 'Base Location', value: 'Sousse, Tunisia', href: '#' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.href}
                    className="flex flex-col sm:flex-row items-center justify-center sm:justify-center gap-8 glass-light rounded-xl p-4 border border-white/5 hover:border-[#C9A84C]/30 transition-all group text-center sm:text-center"
                  >
                    <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A84C]/20 transition-colors">
                      <Icon className="w-5 h-5 text-[#C9A84C]" />
                    </div>
                    <div>
                      <div className="text-[#8892A4] text-xs uppercase tracking-wider">{item.label}</div>
                      <div className="text-white font-medium">{item.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Languages */}
            <div className="glass-light rounded-xl p-5 border border-white/5 text-center">
              <p className="text-[#8892A4] text-sm mb-3 uppercase tracking-wider font-semibold text-center">We speak</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  { flag: '🇬🇧', lang: 'English' },
                  { flag: '🇫🇷', lang: 'French' },
                  { flag: '🇩🇪', lang: 'German' },
                  { flag: '🇹🇳', lang: 'Arabic' },
                ].map((l, i) => (
                  <span key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-sm text-white">
                    {l.flag} {l.lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51791.38879984988!2d10.5908463!3d35.8256427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8b51c6d33cc1%3A0x2699acb64b0e2c43!2sSousse%2C%20Tunisia!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="HTA Taxi Tunisia - Sousse Location"
              />
            </div>
          </div>

          {/* Right: Booking Form */}
          <div
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 border border-white/5"
            >
              <h3 className="font-display text-2xl font-bold text-white mb-10 text-center">
                Request a Transfer Quote
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-luxury"
                      id="contact-name"
                    />
                  </div>
                  <div>
                    <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-luxury"
                      id="contact-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 555 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-luxury"
                      id="contact-phone"
                    />
                  </div>
                  <div>
                    <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Travel Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="input-luxury"
                      id="contact-date"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Pickup Location *</label>
                  <input
                    type="text"
                    name="pickup"
                    required
                    placeholder="e.g. Monastir Airport, Hotel name, City..."
                    value={formData.pickup}
                    onChange={handleChange}
                    className="input-luxury"
                    id="contact-pickup"
                  />
                </div>

                <div>
                  <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Drop-off / Destination *</label>
                  <input
                    type="text"
                    name="dropoff"
                    required
                    placeholder="e.g. Hammamet, Tunis, Sahara Tour..."
                    value={formData.dropoff}
                    onChange={handleChange}
                    className="input-luxury"
                    id="contact-dropoff"
                  />
                </div>

                <div>
                  <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Number of Passengers</label>
                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="input-luxury"
                    id="contact-passengers"
                  >
                    <option value="1">1 passenger</option>
                    <option value="1-2">1-2 passengers</option>
                    <option value="3-4">3-4 passengers</option>
                    <option value="5-7">5-7 passengers</option>
                    <option value="8+">8+ passengers (group)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#8892A4] text-xs uppercase tracking-wider mb-2 block">Additional Information</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Flight number, special requirements, child seats needed..."
                    value={formData.message}
                    onChange={handleChange}
                    className="input-luxury resize-none"
                    id="contact-message"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-4 rounded-xl text-[#0A1628] font-bold text-lg flex items-center justify-center gap-3"
                >
                  {submitted ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Sent via WhatsApp!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Booking Request
                    </>
                  )}
                </button>

                <p className="text-center text-[#8892A4] text-xs">
                  This will open WhatsApp with your booking details pre-filled.
                  <br />We confirm within minutes, 24/7.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
