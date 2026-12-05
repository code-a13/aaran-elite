import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, ChevronDown, ChevronUp, BedDouble } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import { ROOMS, buildWhatsAppUrl } from '../data/hostelData';

export default function Rooms() {
  const [roomType, setRoomType] = useState('Non-AC');
  const [showCompare, setShowCompare] = useState(true);

  return (
    <PageTransition>
      <SEO
        title="Rooms & Monthly Rent (4, 6, 7 & 8 Sharing)"
        path="/rooms"
        description="Transparent monthly rent at Aaran Elite Men's Hostel, Anna Nagar West: 4 Sharing ₹7,000, 6 Sharing ₹6,500, 7 Sharing ₹6,000, 8 Sharing ₹5,500. AC & Non-AC rooms available."
        keywords="4 sharing PG Anna Nagar West, 6 sharing hostel Chennai, affordable boys PG 5500 Chennai"
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Transparent Tariffs</span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 mt-1.5">
                Rooms &amp; Monthly Sharing Options
              </h1>
              <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl">
                Zero brokerage, direct management. Pick your preferred sharing tier and cooling option.
              </p>
            </div>

            <div className="inline-flex bg-zinc-200/80 p-1 rounded-xl self-start">
              {['Non-AC', 'AC'].map((type) => (
                <button
                  key={type}
                  onClick={() => setRoomType(type)}
                  className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    roomType === type ? 'bg-white text-[#12372A] shadow-sm' : 'text-zinc-600'
                  }`}
                >
                  {type} Rooms
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOMS.map((room, idx) => (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-[#12372A]/40 transition-all"
              >
                <div>
                  {/* Room Image with Graceful Fallback */}
                  <div className="relative h-44 bg-[#ECF3EF] flex items-center justify-center overflow-hidden">
                    <img
                      src={room.image}
                      alt={`${room.label} room at Aaran Elite Men's Hostel`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <BedDouble className="w-10 h-10 text-[#12372A]/30 absolute -z-0" />
                    <span className="absolute top-3 left-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded-md bg-[#12372A] text-amber-300">
                      {room.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-xl font-bold text-zinc-900">{room.label}</h2>
                      <span className="text-xs font-semibold text-[#12372A] bg-[#ECF3EF] px-2 py-0.5 rounded">
                        {roomType}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 min-h-[32px]">{room.tagline}</p>

                    <div className="mt-4 pb-4 border-b border-zinc-200">
                      <span className="font-display text-3xl font-bold text-zinc-900">
                        ₹{room.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-zinc-500"> / month</span>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] font-semibold text-zinc-500 mb-1.5">
                        <span>Personal Space</span>
                        <span className="text-zinc-800">{room.spaceScore}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#12372A] rounded-full" style={{ width: `${room.spaceScore}%` }} />
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {room.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-zinc-600">
                          <Check className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Aaran Elite, I want to enquire about ${room.label} (${roomType}) at ₹${room.price.toLocaleString('en-IN')}/month.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#12372A] hover:bg-[#0C261D] text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-amber-400" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Side-by-Side Comparison */}
          <div className="mt-12">
            <button
              onClick={() => setShowCompare(!showCompare)}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#12372A] mb-4 cursor-pointer"
            >
              {showCompare ? 'Hide' : 'Show'} Side-by-Side Room Comparison
              {showCompare ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showCompare && (
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-zinc-200 text-zinc-700">
                      <th className="py-3.5 px-4 font-display font-bold">Sharing Tier</th>
                      <th className="py-3.5 px-4 font-display font-bold">Monthly Rent</th>
                      <th className="py-3.5 px-4 font-display font-bold">AC / Non-AC</th>
                      <th className="py-3.5 px-4 font-display font-bold">Wi-Fi &amp; RO Water</th>
                      <th className="py-3.5 px-4 font-display font-bold">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {ROOMS.map((room) => (
                      <tr key={room.id} className="hover:bg-[#FAF9F6]">
                        <td className="py-3.5 px-4 font-bold text-zinc-900">{room.label}</td>
                        <td className="py-3.5 px-4 font-bold text-[#12372A]">
                          ₹{room.price.toLocaleString('en-IN')} / mo
                        </td>
                        <td className="py-3.5 px-4 text-zinc-600">Both Available</td>
                        <td className="py-3.5 px-4 text-emerald-700 font-semibold">Included</td>
                        <td className="py-3.5 px-4 text-zinc-600">{room.idealFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}