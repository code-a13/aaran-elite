import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Building2, Phone, Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HOSTEL_INFO } from '../data/hostelData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms & Rent' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/contact', label: 'Location & Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-[#12372A] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-medium text-emerald-50">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            Newly Opened • {HOSTEL_INFO.landmark} • Zero Brokerage
          </span>
          <a
            href={`tel:${HOSTEL_INFO.primaryPhone}`}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {HOSTEL_INFO.primaryPhone} / {HOSTEL_INFO.secondaryPhone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Aaran Elite Home">
            <div className="w-10 h-10 rounded-xl bg-[#12372A] flex items-center justify-center text-white shadow-sm group-hover:bg-[#0C261D] transition-colors">
              <Building2 className="w-5 h-5 text-amber-400" />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-bold text-base sm:text-lg tracking-tight text-zinc-900">
                AARAN <span className="text-[#12372A]">ELITE</span>
              </span>
              <span className="block text-[11px] font-medium text-zinc-500">
                Men&apos;s Hostel • Anna Nagar West
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 transition-colors ${
                    isActive ? 'text-[#12372A] font-semibold' : 'text-zinc-600 hover:text-[#12372A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#12372A] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#12372A] hover:bg-[#0C261D] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              Schedule Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-xl text-zinc-700 hover:bg-zinc-100"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-white border-b border-zinc-200 px-4"
            >
              <div className="py-4 space-y-1.5">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive ? 'bg-[#ECF3EF] text-[#12372A]' : 'text-zinc-700 hover:bg-zinc-50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center mt-3 bg-[#12372A] text-white font-semibold py-3 rounded-xl text-sm"
                >
                  Schedule a Free Visit
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}