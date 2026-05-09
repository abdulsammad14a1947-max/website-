import { motion } from 'motion/react';
import Scene from '@/src/components/shared/Scene';
import ServiceList from '@/src/components/sections/ServiceList';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Layer 0: Animated Grid */}
        <div className="absolute inset-0 animated-grid pointer-events-none z-0" />
        
        {/* Layer 1: 3D Scene */}
        <Scene />
        
        {/* Layer 2: Gradients & Overlays */}
        <div className="absolute inset-0 bg-linear-to-b from-bg-deep/0 via-bg-deep/0 to-bg-deep pointer-events-none z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none z-10" />
        
        <div className="relative z-20 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-brand-accent/60 mb-8">
              Revolutionizing Creative Agency Workflows
            </span>
            <h1 className="text-7xl md:text-[11rem] font-bold font-display tracking-tighter mb-8 gradient-text leading-[0.8] uppercase">
                AMPLIFYSTUDIO<span className="text-white/10">.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
              We merge cutting-edge AI automation with premium creative direction to build the agencies of tomorrow.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link 
                to="/services" 
                className="px-8 py-4 bg-brand-accent text-bg-deep font-bold rounded-full flex items-center justify-center gap-2 transition-transform hover:scale-105"
              >
                Explore Services <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-4 border border-white/20 hover:bg-white/10 font-bold rounded-full flex items-center justify-center gap-2 transition-colors text-white"
              >
                Book a Demo
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Badges */}
        <div className="absolute bottom-12 left-12 hidden lg:flex gap-4">
          <div className="px-6 py-4 glass-card rounded-2xl flex flex-col">
            <span className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">Success Rate</span>
            <span className="text-2xl font-display font-bold text-brand-accent">99.2%</span>
          </div>
          <div className="px-6 py-4 glass-card rounded-2xl flex flex-col">
            <span className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">Time Saved</span>
            <span className="text-2xl font-display font-bold text-brand-accent">450k+ Hrs</span>
          </div>
        </div>
      </section>

      {/* Mini Services Preview */}
      <ServiceList />

      {/* Creative Tech Section */}
      <section className="py-32 px-6 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-bold font-display mb-12 leading-none"
            >
              Technology Meets <br />
              <span className="italic text-white/20">Visual Mastery.</span>
            </motion.h2>
            <p className="text-xl text-white/50 leading-relaxed mb-12">
              Our proprietary workflow environment integrates directly with your existing pipeline, enhancing productivity by up to 10x without compromising on aesthetic quality.
            </p>
            <div className="space-y-4">
              {['Adaptive AI Training', 'Real-time 3D Asset Generation', 'Neural Visual Post-production'].map((item) => (
                <div key={item} className="flex items-center gap-4 py-4 border-b border-white/5 uppercase font-mono tracking-tighter text-sm font-bold">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-card p-1">
             <img 
               src="https://picsum.photos/seed/tech/1000/1000" 
               className="w-full h-full object-cover rounded-3xl opacity-50 grayscale hover:grayscale-0 transition-all duration-1000" 
               alt="Tech visualization" 
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-linear-to-t from-bg-deep via-transparent to-transparent" />
             <div className="absolute bottom-8 left-8">
               <span className="text-4xl font-display font-bold">COREV1.0</span>
               <p className="text-xs text-brand-accent font-mono mt-1 font-bold">ACTIVE SYSTEM STATUS: NOMINAL</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
