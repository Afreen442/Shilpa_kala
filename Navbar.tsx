import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { Home, Image as ImageIcon, BookOpen, Heart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'Heritage', path: '/heritage', icon: BookOpen },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
      <div className="glass-card px-6 py-4 flex items-center justify-between shadow-2xl">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 transition-colors relative",
                isActive ? "text-luxury-gold" : "text-luxury-cream/50 hover:text-luxury-cream"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-display font-medium uppercase tracking-wider">
                  {item.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-glow"
                    className="absolute -bottom-1 w-1 h-1 bg-luxury-gold rounded-full shadow-[0_0_8px_#D4AF37]"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
