import ServiceList from '@/src/components/sections/ServiceList';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  return (
    <div className="pt-32 min-h-screen flex flex-col">
      <div className="px-6 md:px-12 max-w-7xl mx-auto w-full mb-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-brand-accent font-mono text-sm uppercase tracking-widest font-bold">Comprehensive Solutions</span>
          <h1 className="text-6xl md:text-8xl font-bold font-display mt-4 tracking-tighter">
            Elevating <br />
            <span className="text-white/20 italic">Digital Assets.</span>
          </h1>
          <p className="max-w-2xl text-xl text-white/50 mt-12 leading-relaxed">
            From automated backend workflows to professional creative photoshoots, we provide an all-in-one ecosystem for the modern era.
          </p>
        </motion.div>
      </div>

      <ServiceList />

      {/* Production Section */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto glass-card rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-20">
             <img 
               src="https://picsum.photos/seed/studio/1200/800" 
               className="w-full h-full object-cover grayscale"
               alt="Studio" 
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-linear-to-tl from-bg-deep via-bg-deep/80 to-transparent" />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-12 max-w-xl">
              Professional Production <br />
              <span className="text-brand-accent uppercase">For AI.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-white/60 mb-8 leading-relaxed">
                  We specialize in professional photoshoots designed specifically for AI training. By capturing models and products from precise angles with controlled lighting, we create "digital twins" that can be manipulated in any environment.
                </p>
                <Link 
                  to="/contact"
                  className="inline-block px-8 py-4 bg-brand-primary text-bg-deep font-bold rounded-full hover:scale-105 transition-transform"
                >
                  Inquire About Production
                </Link>
              </div>
              <div className="space-y-6">
                {[
                  { label: "Precision Calibration", value: "Sub-millimeter" },
                  { label: "Material Fidelity", value: "High-Frequency" },
                  { label: "Light Mapping", value: "Dynamic HDR" }
                ].map((stat) => (
                  <div key={stat.label} className="border-b border-white/5 pb-4">
                    <span className="text-xs text-white/40 uppercase font-mono">{stat.label}</span>
                    <p className="text-2xl font-display font-bold mt-1 text-brand-accent">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
