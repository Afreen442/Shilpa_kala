import { motion } from 'motion/react';
import { mockStories } from '../data/mockData';
import { BookOpen, ArrowRight, History, Map, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Heritage() {
  return (
    <div className="pt-24 pb-32 px-6 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
            <h1 className="text-5xl md:text-8xl font-serif mb-6 lowercase italic gold-gradient-text leading-tight">Heritage <span className="text-luxury-cream not-italic">& stories</span></h1>
            <p className="text-luxury-cream/60 max-w-2xl text-lg font-light leading-relaxed">
              Journey through the centuries-old traditions of Indian sculpture. 
              Understand the geometry, the devotion, and the stories carved into eternity.
            </p>
        </div>

        {/* Featured Story */}
        {mockStories.map((story) => (
          <div key={story.id} className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden mb-20 shadow-2xl border border-white/5 group">
            <img 
                src={story.coverImageUrl} 
                alt={story.title} 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2s]" 
                referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl">
                <span className="text-luxury-gold font-display text-xs uppercase tracking-[0.4em] mb-4 block">Featured Insight</span>
                <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">{story.title}</h2>
                <p className="text-luxury-cream/70 font-light mb-8 line-clamp-3 md:line-clamp-none">{story.content}</p>
                <button className="flex items-center gap-3 text-luxury-gold font-display text-xs uppercase tracking-widest hover:translate-x-2 transition-transform">
                    Read Full Story <ArrowRight size={16} />
                </button>
            </div>
          </div>
        ))}

        {/* Categories / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 glass-card space-y-6 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-xl group-hover:scale-110 transition-transform">
                    <History size={24} />
                </div>
                <h3 className="text-2xl font-serif">Chronicles of Chola</h3>
                <p className="text-luxury-cream/50 font-light text-sm">Discover the bronze and wood carving traditions of Southern India's golden age.</p>
                <span className="text-luxury-gold text-[10px] font-display uppercase tracking-widest block opacity-0 group-hover:opacity-100 transition-opacity">Explore Category</span>
            </div>

            <div className="p-10 glass-card space-y-6 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-xl group-hover:scale-110 transition-transform">
                    <Map size={24} />
                </div>
                <h3 className="text-2xl font-serif">Hoysala Geometry</h3>
                <p className="text-luxury-cream/50 font-light text-sm">The mathematical precision behind star-shaped temple blueprints and soapstone patterns.</p>
                <span className="text-luxury-gold text-[10px] font-display uppercase tracking-widest block opacity-0 group-hover:opacity-100 transition-opacity">Explore Category</span>
            </div>

            <div className="p-10 glass-card space-y-6 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-xl group-hover:scale-110 transition-transform">
                    <Landmark size={24} />
                </div>
                <h3 className="text-2xl font-serif">Tools of the Master</h3>
                <p className="text-luxury-cream/50 font-light text-sm">Visualizing the traditional chisels, hammers, and measuring techniques used for millennia.</p>
                <span className="text-luxury-gold text-[10px] font-display uppercase tracking-widest block opacity-0 group-hover:opacity-100 transition-opacity">Explore Category</span>
            </div>
        </div>

        {/* Story List (Placeholder more) */}
        <div className="mt-20 space-y-8">
            <h4 className="text-xl font-display uppercase tracking-[0.2em] text-luxury-gold border-b border-luxury-gold/20 pb-4">Recent Narratives</h4>
            {[1, 2, 3].map(i => (
                <div key={i} className="flex flex-col md:flex-row items-center gap-8 py-8 border-b border-white/5 hover:bg-white/5 transition-colors px-4 rounded-xl cursor-pointer group">
                    <div className="w-full md:w-48 aspect-video rounded-lg overflow-hidden bg-white/10">
                        <img src={`https://picsum.photos/seed/hist-${i}/400/300`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 space-y-2">
                        <p className="text-luxury-gold text-[10px] font-display uppercase tracking-widest">Culture • Artistry</p>
                        <h5 className="font-serif text-2xl group-hover:text-luxury-gold transition-colors">The Symbolism of the Lotus in Indian Sculpture</h5>
                        <p className="text-luxury-cream/40 text-sm font-light">An analysis of why the lotus remains the most recurring motif across different sculpting traditions...</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
