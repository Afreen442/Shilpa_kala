import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { mockArtworks, mockArtists } from '../data/mockData';
import { HeritageStory } from '../types';
import { MessageCircle, Heart, ChevronLeft, MapPin, Package, History, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Details() {
  const { id } = useParams();
  const artwork = mockArtworks.find(a => a.id === id);
  const artist = mockArtists.find(a => a.id === artwork?.artistId);

  if (!artwork) return <div className="text-center py-20">Artwork not found</div>;

  const handleWhatsAppInquiry = () => {
    const message = `Hello, I am interested in Sculpture ID ${artwork.id} (${artwork.title}) by artist ${artwork.artistName}.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="pb-32 bg-luxury-black min-h-screen">
      {/* Header / Back */}
      <div className="fixed top-6 left-6 z-40">
        <Link to="/gallery" className="p-3 glass-card flex items-center justify-center text-luxury-cream hover:text-luxury-gold transition-colors">
          <ChevronLeft size={24} />
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Gallery Section */}
        <div className="lg:w-1/2 h-[70vh] lg:h-screen lg:sticky lg:top-0">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            src={artwork.mainImageUrl}
            alt={artwork.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/30 via-transparent to-luxury-black/90 pointer-events-none" />
        </div>

        {/* Content Section */}
        <div className="lg:w-1/2 p-6 md:p-12 space-y-12 bg-luxury-black">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <p className="text-luxury-gold font-display text-sm tracking-[0.3em] uppercase">{artwork.type}</p>
              <h1 className="text-5xl md:text-6xl font-serif text-luxury-cream">{artwork.title}</h1>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-display uppercase tracking-wider text-luxury-cream/60">
              <span className="px-4 py-2 glass-card flex items-center gap-2">
                <Package size={14} className="text-luxury-gold" /> {artwork.material}
              </span>
              <span className="px-4 py-2 glass-card flex items-center gap-2">
                <History size={14} className="text-luxury-gold" /> {artwork.style}
              </span>
            </div>

            <p className="text-luxury-cream/70 text-lg font-light leading-relaxed">
              {artwork.description}
            </p>

            {/* Price/Contact Actions */}
            <div className="flex gap-4 pt-4">
              <button 
                onClick={handleWhatsAppInquiry}
                className="flex-1 py-4 bg-luxury-gold text-luxury-black rounded-full font-display font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-luxury-cream transition-colors"
              >
                <MessageCircle size={20} /> Enquire Now
              </button>
              <button className="p-4 glass-card rounded-full text-luxury-cream hover:text-luxury-gold transition-colors">
                <Heart size={24} />
              </button>
            </div>
          </motion.div>

          {/* Artist Profile Card */}
          {artist && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-8 glass-card border-luxury-gold/20"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="font-serif text-2xl mb-1">{artist.name}</h4>
                  <p className="text-luxury-gold text-xs font-display uppercase tracking-widest">{artist.specialty}</p>
                </div>
                <img src={artist.profileImageUrl} alt={artist.name} className="w-20 h-20 rounded-full border-2 border-luxury-gold/50 object-cover" />
              </div>
              <p className="text-luxury-cream/60 text-sm font-light leading-relaxed mb-6 italic">
                "{artist.bio}"
              </p>
              <div className="flex items-center gap-2 text-xs text-luxury-cream/40 overflow-hidden">
                <MapPin size={14} className="flex-shrink-0" /> {artist.location}
              </div>
            </motion.div>
          )}

          {/* Work-in-Progress Timeline */}
          {artwork.wipImages.length > 0 && (
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <h3 className="text-3xl font-serif">The Carving <span className="italic text-luxury-gold">Journey</span></h3>
                <div className="h-[1px] flex-1 bg-luxury-gold/20" />
              </div>
              
              <div className="space-y-12">
                {artwork.wipImages.map((step, idx) => (
                  <div key={idx} className="flex gap-6 items-start group">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-luxury-gold/20 border border-luxury-gold flex items-center justify-center text-luxury-gold font-display text-xs">
                        {idx + 1}
                      </div>
                      <div className="w-[1px] h-32 bg-gradient-to-b from-luxury-gold/50 to-transparent flex-1" />
                    </div>
                    <div className="space-y-4 flex-1 pb-12">
                      <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 group-hover:border-luxury-gold/30 transition-all scale-95 group-hover:scale-100">
                        <img src={step.url} alt={step.stage} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h5 className="font-serif text-xl mb-2 text-luxury-gold italic">{step.stage}</h5>
                        <p className="text-luxury-cream/60 text-sm font-light font-sans">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Heritage Context Link */}
          <section className="pt-12">
            <Link to="/heritage" className="block group">
              <div className="p-8 glass-card border-luxury-gold/10 group-hover:border-luxury-gold/50 transition-all flex items-center justify-between overflow-hidden relative">
                <div className="relative z-10 w-2/3">
                    <h4 className="font-serif text-3xl mb-2">Heritage Story</h4>
                    <p className="text-luxury-cream/50 text-sm font-light mb-4">Discover the traditional techniques and history behind this style of carving.</p>
                    <span className="flex items-center gap-2 text-luxury-gold font-display text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        Explore Now <ArrowRight size={14} />
                    </span>
                </div>
                <div className="absolute right-[-10%] top-[-10%] w-1/2 h-[120%] opacity-20 transform rotate-12 group-hover:rotate-6 group-hover:opacity-40 transition-all">
                    <img src="https://picsum.photos/seed/bg-carving/600/600?grayscale" alt="Background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
