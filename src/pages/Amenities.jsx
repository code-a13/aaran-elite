import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, Wind, Wifi, Droplets, ShieldCheck, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';

const AMENITIES = [
  {
    icon: BedDouble,
    title: 'Spacious, Newly Opened Rooms',
    desc: 'Freshly maintained rooms with proper airflow, organized bed spacing, and regular housekeeping.'
  },
  {
    icon: Wind,
    title: 'AC & Non-AC Options',
    desc: 'Pick air-conditioned comfort or well-ventilated non-AC rooms across all sharing tiers.'
  },
  {
    icon: Wifi,
    title: 'High-Speed Wi-Fi',
    desc: 'Stable broadband built for online classes, UPSC/TNPSC lectures, and remote work meetings.'
  },
  {
    icon: Droplets,
    title: '24/7 RO Drinking Water',
    desc: 'Clean, purified RO drinking water accessible on the premises at all hours.'
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Disciplined Premises',
    desc: 'Peaceful residential street with direct, accountable management and zero brokerage.'
  },
  {
    icon: MapPin,
    title: 'Prime G Block Location',
    desc: 'Adjacent to Chinmaya School—quick access to coaching hubs, mess options, buses, and metro.'
  }
];

export default function Amenities() {
  return (
    <PageTransition>
      <SEO
        title="Amenities & Study-Friendly Lifestyle"
        path="/amenities"
        description="Explore amenities at Aaran Elite Men's Hostel in Anna Nagar West: High-speed Wi-Fi, 24/7 RO drinking water, AC & Non-AC rooms, and a disciplined study environment."
        keywords="UPSC coaching hostel Anna Nagar, Wi-Fi men's PG Anna Nagar West, RO water hostel Chennai"
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Everyday Essentials</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 mt-1.5">
              Everything You Need, Maintained Daily
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base mt-2">
              Designed for residents who value cleanliness, reliable connectivity, and a peaceful daily routine.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AMENITIES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-[#12372A]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#ECF3EF] flex items-center justify-center text-[#12372A] mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-base text-zinc-900">{item.title}</h2>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Trust & Transparency Banner */}
          <div className="mt-12 bg-[#12372A] text-white rounded-2xl p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Malar Study Circle Group
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Simple Check-In, Zero Brokerage.
              </h2>
              <div className="grid sm:grid-cols-2 gap-2.5 pt-2 text-sm text-emerald-100">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Direct management dealing</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Valid ID proof (Aadhaar / College / Office)</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Quiet study-friendly hours</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Walk-in inspection before booking</span>
              </div>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                Check Room Tariffs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}