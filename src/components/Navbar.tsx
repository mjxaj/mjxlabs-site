import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/work' },
    { name: 'Products', path: '/products' },
    { name: 'Company', path: '/team' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3 bg-white/70 backdrop-blur-xl border-b border-black/5 shadow-sm' : 'py-5 bg-transparent'}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center group">
          <span className="text-[20px] font-display font-bold tracking-tighter text-[#1d1d1f] hover:text-[#0071e3] transition-colors">MJX Labs</span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[12px] font-bold tracking-[0.1em] uppercase transition-all hover:text-[#0071e3] ${
                  location.pathname === link.path ? 'text-[#0071e3]' : 'text-[#1d1d1f]/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="bg-[#1d1d1f] text-white px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wider hover:bg-black transition-all shadow-lg shadow-black/5 active:scale-95"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </nav>
  );
}
