import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-24 px-6 md:px-12 border-t border-white/5 mt-auto bg-bg-deep">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Link to="/" className="text-xl font-bold font-display tracking-tighter mb-6 block">
            AMPLIFY<span className="text-brand-accent">STUDIO.</span>
          </Link>
          <p className="text-white/40 max-w-sm">
            Empowering modern businesses with elite AI agents, custom automations, and world-class visual production.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-40">Explore</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link to="/" className="hover:text-brand-accent transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Services</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-40">Connect</h4>
          <ul className="space-y-4 text-white/60">
            <li><a href="https://www.instagram.com/amplify._.studio/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">Instagram</a></li>
            <li><a href="https://www.linkedin.com/in/muhammadhassan-khan" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">LinkedIn (Hassan)</a></li>
            <li><a href="https://www.linkedin.com/in/abdul-samad-b66b7b373/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">LinkedIn (Sammad)</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/5 uppercase tracking-widest font-mono">
        <p>© 2024 AMPLIFYSTUDIO. ALL RIGHTS RESERVED.</p>
        <p className="text-brand-accent/20">ENGINEERED BY AMPLIFYSTUDIO.</p>
      </div>
    </footer>
  );
}
