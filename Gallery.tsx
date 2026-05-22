import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mockArtworks } from '../data/mockData';
import ArtworkCard from '../components/ui/ArtworkCard';
import { Search, Filter, X } from 'lucide-react';

export default function Gallery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Stone Carving', 'Wood Carving', 'Temple Sculpture', 'Modern Sculpture'];

  const filteredArtworks = mockArtworks.filter(artwork => {
    const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artwork.artistName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || artwork.type === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-serif mb-4 leading-tight">Art <span className="italic text-luxury-gold">Gallery</span></h1>
            <p className="text-luxury-cream/50 max-w-lg">Explore our curated collection of traditional and modern carvings from across India.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
            <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold/50 group-hover:text-luxury-gold transition-colors" size={20} />
                <input 
                    type="text" 
                    placeholder="Search by name, artist or style..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-luxury-cream focus:outline-none focus:border-luxury-gold/50 transition-all placeholder:text-luxury-cream/30"
                />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`whitespace-nowrap px-6 py-2 rounded-full border text-xs font-display uppercase tracking-widest transition-all ${
                            activeCategory === cat 
                            ? 'bg-luxury-gold border-luxury-gold text-luxury-black' 
                            : 'border-white/10 text-luxury-cream/60 hover:border-luxury-gold/50'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
                {filteredArtworks.map((artwork) => (
                    <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
            </AnimatePresence>
        </div>

        {filteredArtworks.length === 0 && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
            >
                <X className="mx-auto text-luxury-gold/30 mb-4" size={48} />
                <p className="text-luxury-cream/60 font-serif text-xl italic uppercase tracking-wider">No artifacts found in this collection.</p>
            </motion.div>
        )}
      </div>
    </div>
  );
}
