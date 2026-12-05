import React from 'react';
import { Link } from 'react-router-dom';
import { HOSTEL_INFO, ROOMS } from '../data/hostelData';

export default function Footer() {
  return (
    <footer className="bg-[#0F241C] text-emerald-100/80 py-14 border-t border-emerald-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display font-bold text-white text-lg">AARAN ELITE MEN&apos;S HOSTEL</h3>
          <p className="text-xs font-semibold text-amber-400 mt-1">{HOSTEL_INFO.group}</p>
          <p className="text-sm text-emerald-100/70 mt-3 leading-relaxed">
            Clean, quiet, and affordable men&apos;s accommodation in Anna Nagar West for exam aspirants, students, and working professionals.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-amber-300 transition-colors">Home</Link></li>
            <li><Link to="/rooms" className="hover:text-amber-300 transition-colors">Rooms &amp; Monthly Rent</Link></li>
            <li><Link to="/gallery" className="hover:text-amber-300 transition-colors">Hostel Photos</Link></li>
            <li><Link to="/amenities" className="hover:text-amber-300 transition-colors">Amenities &amp; Lifestyle</Link></li>
            <li><Link to="/contact" className="hover:text-amber-300 transition-colors">Location &amp; Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">Room Tariffs</h4>
          <ul className="space-y-2 text-sm text-emerald-100/70">
            {ROOMS.map((r) => (
              <li key={r.id} className="flex justify-between max-w-[200px]">
                <span>{r.label}</span>
                <span className="font-semibold text-white">₹{r.price.toLocaleString('en-IN')}/mo</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">Address &amp; Contact</h4>
          <address className="not-italic text-sm text-emerald-100/70 space-y-2">
            <p>{HOSTEL_INFO.address}</p>
            <p>
              Phone:{' '}
              <a href={`tel:${HOSTEL_INFO.primaryPhone}`} className="text-white hover:text-amber-300">
                {HOSTEL_INFO.primaryPhone}
              </a>
              ,{' '}
              <a href={`tel:${HOSTEL_INFO.secondaryPhone}`} className="text-white hover:text-amber-300">
                {HOSTEL_INFO.secondaryPhone}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-emerald-900/80 text-xs text-emerald-100/50 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} {HOSTEL_INFO.name}. All rights reserved.</span>
        <span>Anna Nagar West, Chennai – 600040</span>
      </div>
    </footer>
  );
}