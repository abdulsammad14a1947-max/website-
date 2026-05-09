import { motion } from 'motion/react';
import { Mail, MessageSquare, Instagram, Linkedin, Send, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

const CONTACTS = [
  {
    name: 'Abdul Sammad',
    role: 'Founder',
    link: 'https://www.linkedin.com/in/abdul-samad-b66b7b373/',
    icon: Linkedin,
    platform: 'LinkedIn'
  },
  {
    name: 'Hassan',
    role: 'Founder',
    link: 'https://www.linkedin.com/in/muhammadhassan-khan',
    icon: Linkedin,
    platform: 'LinkedIn'
  }
];

export default function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'AI Automation Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (formData.name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (formData.message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState('sending');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', subject: 'AI Automation Inquiry', message: '' });
      } else {
        setFormState('error');
        if (data.errors) {
          const serverErrors: { [key: string]: string } = {};
          data.errors.forEach((err: { path: string; message: string }) => {
            serverErrors[err.path] = err.message;
          });
          setErrors(serverErrors);
        }
      }
    } catch (err) {
      setFormState('error');
      console.error('Submission error:', err);
    }
  };

  return (
    <div className="pt-32 pb-24">
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-8">
            Get in Touch
          </span>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter mb-8 gradient-text uppercase">
            Let's Start <br /> Something Big.
          </h1>
          <p className="text-xl text-white/40 max-w-2xl mx-auto">
            Ready to amplify your brand? Whether you have a specific project in mind or just want to explore possibilities, we're here.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold font-display mb-12 uppercase italic">Direct Access</h2>
            
            <div className="space-y-8 mb-16">
              {CONTACTS.map((contact) => (
                <motion.a
                  key={contact.name}
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-brand-accent/30 transition-all group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center group-hover:bg-brand-accent group-hover:text-bg-deep transition-colors">
                    <contact.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{contact.name}</h3>
                    <p className="text-sm text-brand-accent font-bold uppercase tracking-widest">{contact.role}</p>
                    <p className="text-xs text-white/20 mt-1">Connect on {contact.platform}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/40">
                  <Mail size={18} className="text-brand-accent" />
                  <span className="text-sm">amplifystudio4@gmail.com</span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-4 text-white/40">
                    <Phone size={18} className="text-brand-accent" />
                    <span className="text-sm">03240679789</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/40 ml-8.5">
                    <span className="text-sm">03120117197</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/40">
                  <MapPin size={18} className="text-brand-accent" />
                  <span className="text-sm">Pakistan, Karachi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8 md:p-12 rounded-[3.5rem] border-white/5 relative"
          >
            <div className="absolute inset-x-0 -top-px h-px bg-linear-to-r from-transparent via-brand-accent/30 to-transparent" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Full Name</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text" 
                    placeholder="Enter your name"
                    className={`w-full bg-white/5 border rounded-2xl px-6 py-4 focus:outline-hidden transition-colors text-sm ${
                      errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-brand-accent/50'
                    }`}
                  />
                  {errors.name && <p className="text-[10px] text-red-500 ml-4">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Email Address</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email" 
                    placeholder="Your best email"
                    className={`w-full bg-white/5 border rounded-2xl px-6 py-4 focus:outline-hidden transition-colors text-sm ${
                      errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-brand-accent/50'
                    }`}
                  />
                  {errors.email && <p className="text-[10px] text-red-500 ml-4">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Subject</label>
                <div className="relative">
                  <select 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-hidden focus:border-brand-accent/50 transition-colors text-sm appearance-none cursor-pointer"
                  >
                    <option className="bg-bg-deep">AI Automation Inquiry</option>
                    <option className="bg-bg-deep">Creative Production</option>
                    <option className="bg-bg-deep">Partnership Proposal</option>
                    <option className="bg-bg-deep">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your goals..."
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 focus:outline-hidden transition-colors text-sm resize-none ${
                    errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-brand-accent/50'
                  }`}
                />
                {errors.message && <p className="text-[10px] text-red-500 ml-4">{errors.message}</p>}
              </div>

              <button 
                disabled={formState === 'sending'}
                className="w-full py-5 bg-brand-accent text-bg-deep rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all hover:bg-white disabled:opacity-50"
              >
                {formState === 'sending' ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-bg-deep/20 border-t-bg-deep rounded-full"
                  />
                ) : formState === 'success' ? (
                  <span>Message Sent Successfully</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
              
              {formState === 'error' && (
                <p className="text-[10px] text-red-500 text-center">Something went wrong. Please try again.</p>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
