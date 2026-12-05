import React, { useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink, MessageCircle, Navigation } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import { HOSTEL_INFO, ROOMS, LANDMARKS, buildWhatsAppUrl } from '../data/hostelData';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sharing, setSharing] = useState(ROOMS[0].label);
  const [moveIn, setMoveIn] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello Aaran Elite Men's Hostel,
Name: ${name}
Phone: ${phone}
Preferred Room: ${sharing}
Move-in Date: ${moveIn || 'Flexible'}

I would like to schedule a visit.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <PageTransition>
      <SEO
        title="Location, Map & Contact"
        path="/contact"
        description="Visit Aaran Elite Men's Hostel at G Block, 16th Street, G1003, Adjacent to Chinmaya School, Anna Nagar West, Chennai – 600040. Call 9042044311 / 9486017253."
        keywords="Aaran Elite Men's Hostel address, hostel near Chinmaya School Anna Nagar, G Block 16th street PG"
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Visit Us</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 mt-1.5">
              Location &amp; Contact Details
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base mt-2">
              Located right next to Chinmaya School in G Block, Anna Nagar West.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info + Visit Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-500">Full Address</p>
                    <p className="text-sm font-semibold text-zinc-900 mt-0.5">{HOSTEL_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-500">Direct Contact</p>
                    <div className="flex gap-3 mt-1 text-sm font-bold text-[#12372A]">
                      <a href={`tel:${HOSTEL_INFO.primaryPhone}`} className="hover:underline">{HOSTEL_INFO.primaryPhone}</a>
                      <span className="text-zinc-300">|</span>
                      <a href={`tel:${HOSTEL_INFO.secondaryPhone}`} className="hover:underline">{HOSTEL_INFO.secondaryPhone}</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-500">Walk-In Visits</p>
                    <p className="text-sm text-zinc-700 mt-0.5">Open Daily • Call ahead to confirm available beds</p>
                  </div>
                </div>

                <a
                  href={HOSTEL_INFO.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#ECF3EF] hover:bg-[#dfece5] text-[#12372A] font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Schedule Visit Form */}
              <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-zinc-900">Schedule a Free Visit</h2>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Room Preference</label>
                    <select
                      value={sharing}
                      onChange={(e) => setSharing(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white focus:outline-none focus:border-[#12372A]"
                    >
                      {ROOMS.map((r) => (
                        <option key={r.id} value={r.label}>{r.label} (₹{r.price})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Move-in Date</label>
                    <input
                      type="date"
                      value={moveIn}
                      onChange={(e) => setMoveIn(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#12372A] hover:bg-[#0C261D] text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-amber-400" />
                  Send Details on WhatsApp
                </button>
              </form>
            </div>

            {/* Map + Landmarks */}
            <div className="lg:col-span-7 space-y-6">
              <div className="h-[360px] sm:h-[440px] rounded-2xl overflow-hidden border border-zinc-200 shadow-sm bg-zinc-100">
                <iframe
                  title="Aaran Elite Men's Hostel Location Map"
                  src={HOSTEL_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {LANDMARKS.map((lm) => (
                  <div key={lm.name} className="bg-white border border-zinc-200 rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#ECF3EF] flex items-center justify-center text-[#12372A] shrink-0">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-zinc-900">{lm.name}</h3>
                      <p className="text-xs font-semibold text-[#12372A] mt-0.5">{lm.distance}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{lm.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}