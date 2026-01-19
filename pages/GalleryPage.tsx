
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY } from '../constants';
import SectionHeader from '../components/SectionHeader';

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Bridal', 'Engagement', 'Party', 'Mehndi'];

  const filteredImages = filter === 'All' 
    ? GALLERY 
    : GALLERY.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Bridal Gallery" 
          subtitle="A curated selection of our finest makeup transformations and artistic looks."
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full text-sm uppercase tracking-widest border transition-all ${
                filter === cat 
                  ? 'bg-plum text-white border-plum shadow-lg' 
                  : 'bg-white text-plum border-gray-200 hover:border-plum'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group overflow-hidden break-inside-avoid rounded-sm shadow-md"
              >
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-plum/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center p-4">
                    <h3 className="text-white font-serif text-2xl mb-1">{image.title}</h3>
                    <p className="text-gold-soft text-xs uppercase tracking-widest">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default GalleryPage;
