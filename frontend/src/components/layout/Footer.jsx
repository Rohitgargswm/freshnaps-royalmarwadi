import { Link } from 'react-router-dom';
import { HiOutlineMail } from 'react-icons/hi';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-surface-card border-t border-border-dark mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">BB</span>
              </div>
              <span className="text-lg font-bold text-primary">BrandBazaar</span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Premium home solutions from sleep comfort to heritage furniture. Quality craftsmanship for every room.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-surface-elevated flex items-center justify-center text-text-muted hover:text-primary hover:bg-surface-hover transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* FreshNaps */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">FreshNaps</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link to="/brand/freshnaps?cat=mattresses" className="hover:text-freshnaps transition-colors">Mattresses</Link></li>
              <li><Link to="/brand/freshnaps?cat=pillows" className="hover:text-freshnaps transition-colors">Pillows</Link></li>
              <li><Link to="/brand/freshnaps?cat=bedsheets" className="hover:text-freshnaps transition-colors">Bedsheets</Link></li>
              <li><Link to="/brand/freshnaps?cat=sleep-tech" className="hover:text-freshnaps transition-colors">Sleep Tech</Link></li>
            </ul>
          </div>

          {/* Royal Marwadi */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Royal Marwadi</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><Link to="/brand/royal-marwadi?cat=living-room" className="hover:text-royal transition-colors">Living Room</Link></li>
              <li><Link to="/brand/royal-marwadi?cat=dining-sets" className="hover:text-royal transition-colors">Dining Sets</Link></li>
              <li><Link to="/brand/royal-marwadi?cat=bedroom-furniture" className="hover:text-royal transition-colors">Bedroom Furniture</Link></li>
              <li><Link to="/brand/royal-marwadi?cat=home-decor" className="hover:text-royal transition-colors">Home Decor</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Newsletter</h4>
            <p className="text-sm text-text-secondary mb-4">Join for exclusive offers and design tips.</p>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setEmail(''); }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="flex-1 bg-surface-elevated border border-border-dark rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary"
              />
              <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white gradient-primary hover:opacity-90 transition-opacity">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-border-dark flex flex-col md:flex-row items-center justify-between text-xs text-text-muted">
          <p>© {new Date().getFullYear()} BrandBazaar. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link to="/privacy" className="hover:text-text-secondary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-text-secondary transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-text-secondary transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
