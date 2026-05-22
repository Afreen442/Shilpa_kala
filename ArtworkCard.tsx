import { motion } from 'motion/react';
import { Artwork } from '../../types';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../lib/db';
import { useLiveQuery } from 'dexie-react-hooks';

interface ArtworkCardProps {
  artwork: Artwork;
}

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
  const isFavorite = useLiveQuery(
    async () => {
      const fav = await db.favorites.where('artworkId').equals(artwork.id).first();
      return !!fav;
    },
    [artwork.id]
  );

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      await db.favorites.where('artworkId').equals(artwork.id).delete();
    } else {
      await db.favorites.add({ id: `fav-${artwork.id}`, artworkId: artwork.id });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/artwork/${artwork.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-luxury-brown/20 shadow-xl">
          <img
            src={artwork.mainImageUrl}
            alt={artwork.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
          
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <p className="text-xs font-display text-luxury-gold uppercase tracking-[0.2em] mb-1">
              {artwork.type}
            </p>
            <h3 className="text-xl font-serif text-luxury-cream leading-tight mb-2">
              {artwork.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-luxury-cream/60">
              <span className="w-4 h-[1px] bg-luxury-gold" />
              {artwork.artistName}
            </div>
          </div>
        </div>
      </Link>
      
      <button 
        onClick={toggleFavorite}
        className={`absolute top-4 right-4 p-2 rounded-full glass-card transition-colors ${
            isFavorite ? "text-luxury-gold stroke-[3]" : "text-luxury-cream/80 hover:text-luxury-gold"
        }`}
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>
    </motion.div>
  );
}
