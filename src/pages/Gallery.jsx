import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image as ImageIcon } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import { GALLERY_PHOTOS } from '../data/hostelData';

const CATEGORIES = ['All', 'Exterior', 'Rooms', 'Common Area', 'Amenities'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const filtered =
    filter === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <PageTransition>
      <SEO
        title="Hostel Photo Gallery"
        path="/gallery"
        description="Browse real photos of Aaran Elite Men's Hostel in Anna Nagar West, Chennai—spacious 4, 6, 7 & 8 sharing rooms, building exterior, and clean facilities."
        keywords="Aaran Elite hostel photos, Anna Nagar West PG images, clean boys hostel Chennai"
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6] min-h-[75vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">Real Premises</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 mt-1.5">
              Hostel Photo Gallery
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base mt-2">
              Take a look inside our newly opened G Block property in Anna Nagar West.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#12372A] text-white shadow-sm'
                    : 'bg-white border border-zinc-200 text-zinc-700 hover:border-[#12372A]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((photo) => (
                <motion.div
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setActivePhoto(photo)}
                  className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-60 bg-[#ECF3EF] flex items-center justify-center overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute flex flex-col items-center text-[#12372A]/40 -z-0">
                      <ImageIcon className="w-8 h-8 mb-1" />
                      <span className="text-xs font-medium">Add {photo.src}</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <h2 className="font-display font-semibold text-sm text-zinc-900">{photo.title}</h2>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#ECF3EF] text-[#12372A]">
                      {photo.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-zinc-900/70 text-white hover:bg-zinc-900 cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} className="w-full max-h-[75vh] object-contain bg-zinc-900" />
              <div className="p-4 bg-white flex items-center justify-between">
                <p className="font-display font-bold text-zinc-900">{activePhoto.title}</p>
                <span className="text-xs font-semibold text-[#12372A]">{activePhoto.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}