import { motion } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import { mockArtworks } from '../data/mockData';
import ArtworkCard from '../components/ui/ArtworkCard';
import { User, Settings, Heart, LogOut, Package } from 'lucide-react';

export default function Profile() {
  const favorites = useLiveQuery(() => db.favorites.toArray());
  const favoriteArtworks = mockArtworks.filter(a => favorites?.some(f => f.artworkId === a.id));

  return (
    <div className="pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-32 h-32 rounded-full border-4 border-luxury-gold/30 p-1">
                <img src="https://picsum.photos/seed/user-main/400/400" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
                <h2 className="text-3xl font-serif">Art Collector</h2>
                <p className="text-luxury-gold/60 text-xs font-display uppercase tracking-widest">Member since May 2026</p>
            </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
            <div className="glass-card p-6 text-center">
                <p className="text-2xl font-serif text-luxury-gold">{favorites?.length || 0}</p>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Favorites</p>
            </div>
            <div className="glass-card p-6 text-center">
                <p className="text-2xl font-serif text-luxury-gold">3</p>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Inquiries</p>
            </div>
            <div className="glass-card p-6 text-center">
                <p className="text-2xl font-serif text-luxury-gold">0</p>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Orders</p>
            </div>
        </div>

        {/* Favorites Section */}
        <section className="space-y-8">
            <div className="flex items-center gap-4">
                <h3 className="text-2xl font-serif">Your <span className="italic text-luxury-gold">Wishlist</span></h3>
                <div className="h-[1px] flex-1 bg-white/10" />
            </div>
            
            {favoriteArtworks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {favoriteArtworks.map(artwork => (
                        <ArtworkCard key={artwork.id} artwork={artwork} />
                    ))}
                </div>
            ) : (
                <p className="text-luxury-cream/40 text-center py-12 italic font-serif">Your collection awaits its first masterpiece.</p>
            )}
        </section>

        {/* Settings / Actions */}
        <section className="space-y-4">
            <button className="w-full flex items-center justify-between p-6 glass-card hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                    <User size={20} className="text-luxury-gold" />
                    <span className="font-display text-sm tracking-widest uppercase">Edit Profile</span>
                </div>
                <Settings size={18} className="opacity-30" />
            </button>
            <button className="w-full flex items-center justify-between p-6 glass-card hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4 text-red-400">
                    <LogOut size={20} />
                    <span className="font-display text-sm tracking-widest uppercase">Logout</span>
                </div>
            </button>
        </section>
      </div>
    </div>
  );
}
