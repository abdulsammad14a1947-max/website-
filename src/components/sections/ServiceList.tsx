import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Phone, 
  Clock, 
  Settings, 
  Globe, 
  Image, 
  User, 
  Camera,
  Share2,
  X,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const SERVICES = [
  {
    id: 'workflow',
    title: 'Automated Workflow System',
    description: 'Streamline your operations with intelligence-driven processes that adapt to your business needs.',
    icon: Zap,
    color: 'from-[#63D72A] to-[#63D72A]/40'
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Custom AI entities designed to handle complex logic, data analysis, and decision-making tasks.',
    icon: Cpu,
    color: 'from-[#63D72A]/80 to-white/10'
  },
  {
    id: 'ai-calls',
    title: 'AI Call Agents',
    description: 'Natural-sounding voice AI for seamless customer outreach, inbound support, and appointment setting.',
    icon: Phone,
    color: 'from-[#63D72A] to-transparent'
  },
  {
    id: '24-7',
    title: '24/7 Assistance',
    description: 'Provide round-the-clock support with AI that never sleeps, ensuring your customers are always heard.',
    icon: Clock,
    color: 'from-white/20 to-white/5'
  },
  {
    id: 'automations',
    title: 'Automations',
    description: 'Eliminate repetitive tasks by automating your entire digital ecosystem with cutting-edge tech.',
    icon: Settings,
    color: 'from-[#63D72A]/60 to-[#63D72A]/10'
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Bespoke, high-performance websites built with the latest technologies and AI-enhanced features.',
    icon: Globe,
    color: 'from-white/30 to-transparent'
  },
  {
    id: 'photoshoots',
    title: 'Product Photoshoots',
    description: 'Capturing your products with high-end equipment and professional lighting for maximum impact.',
    icon: Image,
    color: 'from-white/10 to-transparent'
  },
  {
    id: 'model-photos',
    title: 'Professional Model Photoshoots',
    description: 'Working with top-tier talent to showcase your brand in the best possible light.',
    icon: User,
    color: 'from-[#63D72A]/40 to-transparent'
  },
  {
    id: 'ai-photos',
    title: 'Product Photoshoots for AI',
    description: 'Specialized photography optimized for AI generation, allowing for infinite creative variations.',
    icon: Camera,
    color: 'from-[#63D72A] to-white/20'
  }
];

export default function ServiceList() {
  const [sharingService, setSharingService] = useState<typeof SERVICES[0] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = (service: typeof SERVICES[0], e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSharingService(service);
  };

  const copyToClipboard = () => {
    if (!sharingService) return;
    const url = `${window.location.origin}/services#${sharingService.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-brand-accent font-mono text-sm uppercase tracking-widest font-bold"
        >
          Our Capabilities
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mt-4 font-display"
        >
          Future-Ready <br />
          <span className="text-white/20 italic">Services.</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12, transition: { duration: 0.3, ease: "easeOut" } }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative p-8 glass-card rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all cursor-pointer hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(99,215,42,0.1)] flex flex-col h-full"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-bl ${service.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`} />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,215,42,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="flex justify-between items-start mb-6">
              <service.icon className="w-12 h-12 text-brand-primary group-hover:text-brand-accent group-hover:scale-110 transition-all duration-500" />
              <button 
                onClick={(e) => handleShare(service, e)}
                className="p-2 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-brand-accent hover:border-brand-accent/50 transition-all relative z-10"
                title="Share Service"
              >
                <Share2 size={16} />
              </button>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 font-display leading-tight">
              {service.title}
            </h3>
            
            <p className="text-white/40 leading-relaxed mb-6 flex-grow">
              {service.description}
            </p>

            <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
              <Link 
                to={`/services#${service.id}`} 
                className="inline-flex items-center text-sm font-semibold hover:gap-2 transition-all text-white/60 hover:text-brand-accent"
              >
                Details <span className="ml-1">→</span>
              </Link>

              <Link 
                to="/contact" 
                className="px-4 py-2 text-xs font-bold bg-brand-accent/10 hover:bg-brand-accent hover:text-bg-deep text-brand-accent rounded-full transition-all border border-brand-accent/20"
              >
                Inquire
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {sharingService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSharingService(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass-card p-8 rounded-[2rem] border-brand-accent/20"
            >
              <button 
                onClick={() => setSharingService(null)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-brand-accent/10">
                  <sharingService.icon className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-display leading-tight">Share Service</h4>
                  <p className="text-sm text-white/40">{sharingService.title}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                  <span className="text-sm text-white/60 truncate font-mono">
                    {window.location.origin}/services#{sharingService.id}
                  </span>
                  <button 
                    onClick={copyToClipboard}
                    className="flex-shrink-0 px-4 py-2 rounded-lg bg-brand-accent text-bg-deep text-xs font-bold transition-transform active:scale-95"
                  >
                    {copied ? <Check size={16} /> : 'Copy'}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {['Twitter', 'LinkedIn'].map((platform) => (
                    <button 
                      key={platform}
                      className="py-3 rounded-xl border border-white/10 text-sm font-bold hover:bg-white/5 transition-colors uppercase tracking-widest text-xs"
                      onClick={() => {
                        const url = encodeURIComponent(`${window.location.origin}/services#${sharingService.id}`);
                        const text = encodeURIComponent(`Check out ${sharingService.title} by AMPLIFYSTUDIO!`);
                        const shareUrl = platform === 'Twitter' 
                          ? `https://twitter.com/intent/tweet?text=${text}&url=${url}`
                          : `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                        window.open(shareUrl, '_blank');
                      }}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
