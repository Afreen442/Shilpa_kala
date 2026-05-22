import { motion } from 'motion/react';
import { mockArtworks, mockArtists, mockStories } from '../data/mockData';
import ArtworkCard from '../components/ui/ArtworkCard';
import { ArrowRight, Sparkles, ShieldCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pb-32">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/sculpture-hero/1920/1080?grayscale"
            alt="Ancient Sculpture"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
        </div>

        <div className="relative z-10 px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-luxury-gold font-display text-sm tracking-[0.4em] uppercase mb-4 block">
              Ancient Wisdom • Modern Vision
            </span>
            <h1 className="text-5xl md:text-8xl font-serif text-luxury-cream mb-6 leading-tight">
              Shilpa-Kala <br />
              <span className="italic gold-gradient-text">Showcase</span>
            </h1>
            <p className="text-luxury-cream/60 max-w-xl mx-auto mb-10 text-lg font-light leading-relaxed">
              Discover the profound heritage of Indian stone and wood carvings.
              Connecting master artisans with global collectors.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/gallery"
                className="px-8 py-4 bg-luxury-gold text-luxury-black font-display font-semibold uppercase tracking-widest rounded-full hover:bg-luxury-cream transition-colors w-full sm:w-auto"
              >
                Browse Gallery
              </Link>
              <Link
                to="/heritage"
                className="px-8 py-4 glass-card text-luxury-cream font-display font-semibold uppercase tracking-widest hover:bg-white/10 transition-colors w-full sm:w-auto border border-luxury-gold/30"
              >
                Our Heritage
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-luxury-gold/50"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Highlights */}
      <section className="px-6 py-20 bg-luxury-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 glass-card flex items-center justify-center mx-auto text-luxury-gold">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-serif">Original Masterpieces</h3>
              <p className="text-luxury-cream/50 text-sm font-light">Each piece is hand-carved using ancient traditional methods passed through generations.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 glass-card flex items-center justify-center mx-auto text-luxury-gold">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-serif">Authentic Heritage</h3>
              <p className="text-luxury-cream/50 text-sm font-light">Direct interaction with certified Shilpis ensuring transparency and cultural preservation.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 glass-card flex items-center justify-center mx-auto text-luxury-gold">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-serif">Global Delivery</h3>
              <p className="text-luxury-cream/50 text-sm font-light">Secure shipping of delicate stone and wood artworks across international borders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gallery Preview */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl mb-4 font-serif">Featured <span className="italic text-luxury-gold">Artworks</span></h2>
              <div className="w-20 h-[2px] bg-luxury-gold" />
            </div>
            <Link to="/gallery" className="text-luxury-gold hover:text-luxury-cream flex items-center gap-2 font-display text-xs uppercase tracking-widest transition-colors mb-2">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </div>
      </section>

      {/* Artists section preview */}
      <section className="px-6 py-20 bg-luxury-brown/10">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif">Meet the <span className="italic text-luxury-gold">Sculptors</span></h2>
                <p className="text-luxury-cream/60 text-lg font-light leading-relaxed">
                    Behind every masterpiece is a lifetime of devotion. Our platform honors the hands that breathe life into stone and wood.
                </p>
                <div className="space-y-4">
                    {mockArtists.map(artist => (
                        <div key={artist.id} className="flex items-center gap-4 p-4 glass-card">
                            <img src={artist.profileImageUrl} alt={artist.name} className="w-16 h-16 rounded-full object-cover border border-luxury-gold/30" />
                            <div>
                                <h4 className="font-serif text-lg">{artist.name}</h4>
                                <p className="text-xs text-luxury-gold uppercase tracking-wider">{artist.specialty}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 w-full aspect-square relative rounded-3xl overflow-hidden border border-luxury-gold/20 shadow-2xl">
                <img src="https://picsum.photos/seed/artist-main/800/800" alt="Artisan at work" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-center glass-card p-6 border-luxury-gold/50">
                    <p className="text-luxury-gold font-display text-xs uppercase tracking-widest mb-1 italic">Artisan Legacy</p>
                    <p className="font-serif text-xl">"Carving is not making shapes, it's removing what doesn't belong to the spirit of the stone."</p>
                </div>
            </div>
         </div>
      </section>
    </div>
  );
}
