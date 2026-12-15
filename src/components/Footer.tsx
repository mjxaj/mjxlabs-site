import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#d2d2d7]/30 py-12 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-10">
          <div className="col-span-2">
            <Link to="/" className="text-[18px] font-bold tracking-tight text-[#1d1d1f] mb-3 block">MJX Labs</Link>
            <p className="text-[#86868b] text-[13px] max-w-[320px] leading-relaxed mb-2">
              Building the AI infrastructure ambitious companies run on. Engineering resilient, scalable intelligence.
            </p>
            <p className="text-[#86868b] text-[12px] font-medium">
              MJX Labs & Investors Insight Research are owned and operated by VEUJ INFOTECH PRIVATE LIMITED.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#1d1d1f] font-bold text-[11px] uppercase tracking-wider mb-3">Services</h4>
            <ul className="space-y-1.5">
              <li><Link to="/services" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">AI Development</Link></li>
              <li><Link to="/services" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Data Strategy</Link></li>
              <li><Link to="/services" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Cloud Architecture</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1d1d1f] font-bold text-[11px] uppercase tracking-wider mb-3">Work</h4>
            <ul className="space-y-1.5">
              <li><Link to="/work" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Fintech</Link></li>
              <li><Link to="/work" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Logistics</Link></li>
              <li><Link to="/work" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Healthcare</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1d1d1f] font-bold text-[11px] uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-1.5">
              <li><Link to="/team" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Our Story</Link></li>
              <li><Link to="/team" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Careers</Link></li>
              <li><Link to="/blog" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Press</Link></li>
            </ul>
          </div>
        </div>

        <div className="mb-10">
          <h4 className="text-[#1d1d1f] font-bold text-[11px] uppercase tracking-wider mb-3">Connect</h4>
          <div className="flex flex-wrap gap-5">
            <a href="https://wa.me/919226167634?text=Hi%20MJX%20Labs%2C%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20development%20services." target="_blank" rel="noopener noreferrer" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">WhatsApp</a>
            <a href="#" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">LinkedIn</a>
            <a href="#" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">Twitter</a>
            <a href="#" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[13px]">GitHub</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#d2d2d7]/30 gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
            <p className="text-[#86868b] text-[12px]">
              © 2026 MJX Labs. Owned and operated by VEUJ INFOTECH PRIVATE LIMITED. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
              <Link to="/privacy" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[12px]">Privacy Policy</Link>
              <Link to="/terms" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[12px]">Terms of Service</Link>
              <Link to="/refund-policy" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[12px]">Refund Policy</Link>
              <Link to="/shipping-policy" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[12px]">Shipping Policy</Link>
              <Link to="/contact" className="text-[#86868b] hover:text-[#0071e3] transition-colors text-[12px]">Contact Us</Link>
            </div>
          </div>
          <div className="text-[#86868b] text-[12px] text-center md:text-right">
            MJX Labs is owned and operated by VEUJ INFOTECH PRIVATE LIMITED.
          </div>
        </div>
      </div>
    </footer>
  );
}
