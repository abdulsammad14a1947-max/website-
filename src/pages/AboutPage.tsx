import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Users, Zap, Shield, Globe, Award, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

import { Link } from 'react-router-dom';


const VALUES = [
  {
    icon: Zap,
    title: 'Extreme Speed',
    description: 'We prioritize performance and delivery speed without compromising architecture.'
  },
  {
    icon: Shield,
    title: 'Absolute Integrity',
    description: 'Your data and brand are secured with enterprise-grade standards.'
  },
  {
    icon: Globe,
    title: 'Global Vision',
    description: 'Building tools that scale across borders and languages effortlessly.'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'If it\'s not world-class, it doesn\'t leave our studio.'
  }
];

const STATS = [
  { label: 'AI Models Deployed', value: '50+' },
  { label: 'Creative Projects', value: '200+' },
  { label: 'Global Clients', value: '120+' },
  { label: 'Workflows Automated', value: '1k+' }
];

const TESTIMONIALS = [
  {
    quote: "Amplify Studio didn't just build us a tool; they redefined our entire content pipeline. The efficiency gains were immediate and massive.",
    author: "James Chen",
    position: "CTO, Vector Dynamics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The team's ability to blend high-end creative direction with deep technical AI expertise is unique in the industry.",
    author: "Elena Rodriguez",
    position: "Creative Director, Nexus Fashion",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Working with Hassan and Sammad felt like having a powerhouse R&D department. They solve problems before you even see them.",
    author: "Marcus Thorne",
    position: "Founder, Zenith AI",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  }
];

export default function AboutPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-8">
            Our Identity
          </span>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter mb-8 gradient-text uppercase">
            Architects of <br /> Digital Tomorrow.
          </h1>
          <p className="text-xl text-white/40 max-w-3xl mx-auto leading-relaxed">
            Amplify Studio was founded on the belief that AI shouldn't just be an "add-on" but the core engine of creative and operational excellence.
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl text-center border-white/5"
            >
              <div className="text-4xl md:text-5xl font-bold font-display text-brand-accent mb-2">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/20 font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="px-6 md:px-12 bg-charcoal py-32 border-y border-white/5 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tighter mb-8 uppercase italic">
              Our Mission:<br />
              <span className="text-brand-accent">Unlocking Human Potential</span> Through Intelligent Automation.
            </h2>
            <p className="text-white/40 leading-relaxed mb-8">
              We eliminate the friction between imagination and execution. By building the bridges between human creativity and sovereign AI systems, we empower founders to build giants with lean teams.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VALUES.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                    <value.icon className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{value.title}</h4>
                    <p className="text-xs text-white/30 leading-snug">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square rounded-[3rem] overflow-hidden relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop" 
              alt="Futuristic Tech"
              className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg-deep to-transparent opacity-60" />
            <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 md:px-12 bg-charcoal/50 py-32 border-y border-white/5 mb-32 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-brand-accent mx-auto mb-8 opacity-20" />
          
          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <p className="text-2xl md:text-3xl font-display leading-tight italic">
                  "{TESTIMONIALS[currentTestimonial].quote}"
                </p>
                
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={TESTIMONIALS[currentTestimonial].image} 
                    alt={TESTIMONIALS[currentTestimonial].author}
                    className="w-12 h-12 rounded-full grayscale border border-white/10"
                  />
                  <div className="text-left">
                    <div className="font-bold text-sm">{TESTIMONIALS[currentTestimonial].author}</div>
                    <div className="text-[10px] uppercase tracking-widest text-white/30">{TESTIMONIALS[currentTestimonial].position}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Dots */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentTestimonial ? 'bg-brand-accent w-6' : 'bg-white/10 hover:bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Side Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12">
              <button 
                onClick={prevTestimonial}
                className="p-3 rounded-full hover:bg-white/5 transition-colors text-white/20 hover:text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12">
              <button 
                onClick={nextTestimonial}
                className="p-3 rounded-full hover:bg-white/5 transition-colors text-white/20 hover:text-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto">
        <div className="glass-card p-12 rounded-[3.5rem] text-center relative overflow-hidden border-brand-accent/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,215,42,0.1)_0%,transparent_70%)] pointer-events-none" />
          <h2 className="text-4xl font-bold font-display mb-8">Ready to amplify <br /> your operations?</h2>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-brand-accent text-bg-deep rounded-full font-bold text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(99,215,42,0.3)] transition-all hover:bg-white hover:scale-105 active:scale-95"
          >
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
