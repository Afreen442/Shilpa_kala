import { motion } from 'motion/react';
import { Package, Users, BookOpen, MessageSquare, Plus, Trash2, Edit } from 'lucide-react';
import { mockArtworks, mockArtists } from '../data/mockData';

export default function Admin() {
  return (
    <div className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl md:text-5xl font-serif italic text-luxury-gold">Admin <span className="text-luxury-cream not-italic">Dashboard</span></h1>
        <button className="px-6 py-3 bg-luxury-gold text-luxury-black rounded-full font-display text-xs uppercase tracking-widest font-bold hover:bg-luxury-cream transition-colors flex items-center gap-2">
            <Plus size={18} /> Add Artwork
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
        <div className="glass-card p-8 border-luxury-gold/10">
            <Package className="text-luxury-gold mb-4" />
            <h3 className="text-3xl font-serif">{mockArtworks.length}</h3>
            <p className="text-xs uppercase tracking-widest opacity-50">Sculptures</p>
        </div>
        <div className="glass-card p-8 border-luxury-gold/10">
            <Users className="text-luxury-gold mb-4" />
            <h3 className="text-3xl font-serif">{mockArtists.length}</h3>
            <p className="text-xs uppercase tracking-widest opacity-50">Active Shilpis</p>
        </div>
        <div className="glass-card p-8 border-luxury-gold/10">
            <MessageSquare className="text-luxury-gold mb-4" />
            <h3 className="text-3xl font-serif">12</h3>
            <p className="text-xs uppercase tracking-widest opacity-50">New Inquiries</p>
        </div>
        <div className="glass-card p-8 border-luxury-gold/10">
            <BookOpen className="text-luxury-gold mb-4" />
            <h3 className="text-3xl font-serif">5</h3>
            <p className="text-xs uppercase tracking-widest opacity-50">Heritage Stories</p>
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-serif tracking-widest uppercase">Quick <span className="text-luxury-gold italic">Actions</span></h2>
        <div className="overflow-x-auto glass-card">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-white/10 text-luxury-gold/50 text-[10px] uppercase tracking-[0.2em]">
                        <th className="p-6">Artwork</th>
                        <th className="p-6">Artist</th>
                        <th className="p-6">Category</th>
                        <th className="p-6 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-sm font-light">
                    {mockArtworks.map(art => (
                        <tr key={art.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="p-6 font-serif text-lg">{art.title}</td>
                            <td className="p-6">{art.artistName}</td>
                            <td className="p-6 text-xs uppercase opacity-60 tracking-wider">{art.type}</td>
                            <td className="p-6 text-right">
                                <div className="flex items-center justify-end gap-4">
                                    <button className="text-blue-400 hover:text-blue-300"><Edit size={18} /></button>
                                    <button className="text-red-400 hover:text-red-300"><Trash2 size={18} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
