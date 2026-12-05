import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Wifi,
  MapPin,
  ArrowRight,
  Navigation,
  Users,
  MessageCircle,
  BookOpen,
  Briefcase,
  GraduationCap,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import { HOSTEL_INFO, ROOMS, FAQS, buildWhatsAppUrl } from '../data/hostelData';

export default function Home() {
  const [selectedRoom, setSelectedRoom] = useState(ROOMS[0]);
  const [roomType, setRoomType] = useState('Non-AC');
  const [openFaq, setOpenFaq] = useState(0);

  const waLink = buildWhatsAppUrl(
    `Hi Aaran Elite Men's Hostel, I'm interested in the ${selectedRoom.label} (${roomType}) room at ₹${selectedRoom.price.toLocaleString(
      'en-IN'
    )}/month. Please share bed availability.`
  );

  return (
    <PageTransition>
      <SEO
        path="/"
        description="Aaran Elite Men's Hostel (Malar Study Circle Group) in G Block, Anna Nagar West, Chennai. Affordable 4, 6, 7 & 8 sharing AC/Non-AC rooms starting at ₹5,500/month."
        keywords="Aaran Elite Men's Hostel, men's hostel Anna Nagar West, gents PG Chennai 600040, hostel near Chinmaya School"
      />

      {/* Hero Section */}
      <section className="pt-10 pb-16 sm:pt-16 sm:pb-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECF3EF] border border-[#12372A]/15 text-xs font-semibold text-[#12372A]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              {HOSTEL_INFO.group}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.12]">
              Clean, Quiet &amp; Affordable Men&apos;s Hostel in{' '}
              <span className="text-[#12372A]">Anna Nagar West.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed">
              Right next to Chinmaya School in G Block. Transparent monthly rent starting at{' '}
              <strong className="text-zinc-900 font-semibold">₹5,500/month</strong>—built for{' '}
              <strong className="text-zinc-900 font-semibold">UPSC/TNPSC aspirants, students, and IT professionals.</strong>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2.5 bg-[#FAF9F6] border border-zinc-200 rounded-xl p-3">
                <ShieldCheck className="w-5 h-5 text-[#12372A] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-zinc-800">Zero Brokerage</span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#FAF9F6] border border-zinc-200 rounded-xl p-3">
                <Wifi className="w-5 h-5 text-[#12372A] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-zinc-800">High-Speed Wi-Fi</span>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 bg-[#FAF9F6] border border-zinc-200 rounded-xl p-3">
                <MapPin className="w-5 h-5 text-[#12372A] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-zinc-800">Near Chinmaya School</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 bg-[#12372A] hover:bg-[#0C261D] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all text-sm sm:text-base"
              >
                Explore All Rooms
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-300 font-semibold px-5 py-3.5 rounded-xl transition-all text-sm sm:text-base"
              >
                View Hostel Photos
              </Link>
            </div>
          </motion.div>

          {/* Quick Room Finder Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#FAF9F6] border border-zinc-200/90 rounded-2xl p-5 sm:p-6 shadow-xl shadow-zinc-200/50">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
                <div>
                  <h2 className="font-display font-bold text-lg text-zinc-900">Quick Room Finder</h2>
                  <p className="text-xs text-zinc-500">Pick sharing &amp; check monthly rent</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                  Beds Open
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {ROOMS.map((room) => {
                  const active = selectedRoom.id === room.id;
                  return (
                    <button
                      key={room.id}
                      onClick={() => setSelectedRoom(room)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#12372A] bg-[#12372A] text-white shadow-sm'
                          : 'border-zinc-200 bg-white text-zinc-800 hover:border-[#12372A]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm">{room.label}</span>
                        <Users className={`w-3.5 h-3.5 ${active ? 'text-amber-400' : 'text-zinc-400'}`} />
                      </div>
                      <div className={`text-xs mt-1 font-medium ${active ? 'text-emerald-100' : 'text-zinc-500'}`}>
                        ₹{room.price.toLocaleString('en-IN')}/mo
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-1.5 bg-zinc-200/70 p-1 rounded-xl">
                {['Non-AC', 'AC'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setRoomType(type)}
                    className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                      roomType === type ? 'bg-white text-[#12372A] shadow-sm' : 'text-zinc-600'
                    }`}
                  >
                    {type} Room
                  </button>
                ))}
              </div>

              <div className="mt-5 p-4 rounded-xl bg-white border border-zinc-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-zinc-500 block">
                    {selectedRoom.label} • {roomType}
                  </span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="font-display text-2xl font-bold text-zinc-900">
                      ₹{selectedRoom.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-medium text-zinc-500">/ month</span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#ECF3EF] text-[#12372A]">
                  {selectedRoom.badge}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#12372A] hover:bg-[#0C261D] text-white font-semibold py-3.5 px-4 rounded-xl transition-all text-sm shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-amber-400" />
                  Check {selectedRoom.label} on WhatsApp
                </a>
                <a
                  href={HOSTEL_INFO.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 font-semibold py-3 px-4 rounded-xl transition-all text-sm"
                >
                  <Navigation className="w-4 h-4 text-[#12372A]" />
                  Open Hostel Location on Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who It's Built For */}
      <section className="py-16 bg-[#FAF9F6] border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: BookOpen,
                title: 'Competitive Exam Aspirants',
                desc: 'Backed by Malar Study Circle Group—calm, study-first environment near Anna Nagar coaching centers.'
              },
              {
                icon: Briefcase,
                title: 'Working Professionals',
                desc: 'Reliable Wi-Fi, clean rooms, and smooth daily commute across Anna Nagar, Ambattur, and central Chennai.'
              },
              {
                icon: GraduationCap,
                title: 'College Students',
                desc: 'Safe residential locality with transparent monthly rent starting at ₹5,500 and zero brokerage.'
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white border border-zinc-200/90 rounded-2xl p-6 hover:border-[#12372A]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#ECF3EF] flex items-center justify-center text-[#12372A] mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-zinc-900">{item.title}</h3>
                <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Common Questions</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 mt-1.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-[#FAF9F6] border border-zinc-200 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-zinc-900">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#12372A] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-zinc-600 leading-relaxed border-t border-zinc-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}