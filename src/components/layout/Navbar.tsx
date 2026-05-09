import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-8 px-6 py-3 border rounded-full pointer-events-auto bg-bg-deep/50 backdrop-blur-md border-white/5"
      >
        <Link to="/" className="text-lg md:text-xl font-bold font-display tracking-tighter shrink-0 flex items-center group">
          <span className="text-brand-primary group-hover:text-brand-accent transition-colors duration-300">AMPLIFY</span>
          <span className="text-brand-accent group-hover:text-brand-primary transition-colors duration-300">STUDIO</span>
          <span className="text-white/20 block group-hover:translate-x-1 transition-transform">.</span>
        </Link>
        
        <div className="hidden sm:flex items-center gap-4 md:gap-8 px-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-brand-accent py-2",
                location.pathname === item.path ? "text-brand-accent" : "text-white/40"
              )}
            >
              <span className="relative">
                {item.label}
                {location.pathname === item.path && (
                  <motion.div 
                    layoutId="nav-active"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-accent"
                  />
                )}
              </span>
            </Link>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white pointer-events-auto"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link 
          to="/contact" 
          className="hidden md:block px-4 py-1.5 text-sm font-semibold text-bg-deep bg-brand-accent rounded-full transition-transform hover:scale-105"
        >
          Get Started
        </Link>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-40 bg-bg-deep flex flex-col items-center justify-center gap-8 p-6 md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="text-4xl font-display font-bold hover:text-brand-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-8 text-white/60 hover:text-white"
          >
            Close
          </button>
        </motion.div>
      )}
    </nav>
  );
}
