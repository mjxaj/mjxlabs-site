import { Link } from 'react-router-dom';

export default function Products() {
  const products = [
    {
      id: 'mediapulse-ai',
      title: 'MediaPulse AI',
      category: 'AI · Media & Publishing',
      industry: 'Media & Publishing',
      image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=800&auto=format&fit=crop',
      icon: 'settings_input_antenna',
      description: 'Automated news curation, summarisation, and multi-platform publishing pipeline. Built for digital media companies replacing manual editorial workflows.'
    },
    {
      id: 'ai-pr-agent',
      title: 'AI PR Agent',
      category: 'AI · Marketing',
      industry: 'Startups & D2C',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
      icon: 'campaign',
      description: 'Autonomous press release writing, journalist database outreach, and media coverage tracking — all in your brand voice.'
    },
    {
      id: 'whatsapp-sales-agent',
      title: 'WhatsApp Sales Agent',
      category: 'AI · Sales',
      industry: 'D2C · Real Estate',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=800&auto=format&fit=crop',
      icon: 'chat_bubble',
      description: 'Converts inbound leads on WhatsApp automatically — handles objections, qualifies prospects, books discovery calls, and follows up.'
    },
    {
      id: 'ai-sales-agent',
      title: 'AI Sales Agent',
      category: 'AI · B2B Sales',
      industry: 'SaaS · Agencies',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      icon: 'ads_click',
      description: 'Automated B2B outreach, personalised follow-up sequences, and CRM pipeline management. Identifies ideal prospects and books meetings.'
    },
    {
      id: 'influencer-outreach-bot',
      title: 'Influencer Outreach Bot',
      category: 'AI · Marketing',
      industry: 'D2C · E-commerce',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop',
      icon: 'public',
      description: 'Discovers relevant creators across Instagram and YouTube, sends personalised pitch messages, and manages negotiation threads.'
    },
    {
      id: 'fitness-diet-bot',
      title: 'Fitness Diet Bot',
      category: 'AI · Health',
      industry: 'Health & Wellness',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
      icon: 'eco',
      description: 'Delivers personalised meal plans, macro calculations, and fitness advice through a conversational chat interface.'
    }
  ];

  return (
    <div className="bg-white text-[#1d1d1f] font-sans">
      {/* Hero Section */}
      <header className="pt-28 pb-10 px-6 max-w-[1200px] mx-auto flex flex-col items-start">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#86868b] mb-3">Products</span>
        <h1 className="text-[32px] md:text-[44px] font-bold tracking-tight leading-[1] text-[#1d1d1f] mb-4 max-w-4xl">
          Six AI systems.<br />Built, tested, and deployed.
        </h1>
        <p className="text-[16px] md:text-[17px] text-[#424245] leading-relaxed max-w-[540px] mb-6">
          These are not prototypes. Every product listed here is live, running in production, and available to deploy for your business — customised to your brand and workflow in under 15 days.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-semibold transition-all hover:opacity-90 active:scale-95 flex items-center gap-2">
            Deploy for my business <span className="material-icons text-[16px]">arrow_forward</span>
          </Link>
          <button className="border border-[#d2d2d7] px-5 py-2 rounded-full text-[14px] font-semibold transition-all hover:bg-[#f5f5f7] active:scale-95">
            Book a demo
          </button>
        </div>
      </header>

      {/* Products Grid Section */}
      <section className="bg-[#f5f5f7] py-10 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article key={product.title} className="bg-white border border-[#d2d2d7]/30 rounded-[20px] overflow-hidden flex flex-col h-full transition-all duration-400 hover:shadow-xl group">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
                    <span className="material-icons text-[#1d1d1f] text-[20px] block">{product.icon}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-[#f0fdf4] text-[#15803d] border border-[#bbf7d0] px-2 py-0.5 rounded-full text-[9px] font-bold">
                    LIVE
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-1 tracking-tight">{product.title}</h3>
                  <span className="text-[10px] uppercase tracking-wider text-[#86868b] font-bold mb-3 block">{product.category}</span>
                  <p className="text-[13px] text-[#424245] leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-[#f5f5f7]">
                    <span className="px-2.5 py-0.5 bg-[#f5f5f7] rounded-full text-[9px] font-medium text-[#1d1d1f]">{product.industry}</span>
                    <Link className="text-[#0071e3] font-bold text-[13px] flex items-center gap-1 group-hover:gap-2 transition-all" to={`/products/${product.id}`}>View details <span className="material-icons text-[15px]">arrow_forward</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Customisation Banner */}
          <div className="mt-8 bg-white rounded-[20px] p-6 flex flex-col lg:flex-row items-center gap-6 border border-[#d2d2d7]/30 shadow-sm">
            <div className="flex-1">
              <h3 className="text-[20px] font-bold text-[#1d1d1f] mb-2 tracking-tight">Need something custom?</h3>
              <p className="text-[13px] text-[#424245] leading-relaxed max-w-xl">
                Every product above can be white-labelled and customised for your brand, integrated with your existing systems, and deployed in under 15 days.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-[#1d1d1f]">15 days</span>
                  <span className="text-[11px] text-[#86868b] font-medium">Average deployment</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-[#1d1d1f]">From $5,000</span>
                  <span className="text-[11px] text-[#86868b] font-medium">Starting price</span>
                </div>
              </div>
              <Link to="/contact" className="bg-[#0071e3] text-white px-5 py-2.5 rounded-full text-[13px] font-bold transition-all hover:opacity-90 active:scale-95 whitespace-nowrap">
                Talk to us about customisation <span className="material-icons text-[16px] align-middle ml-1">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-8 px-6 max-w-[1200px] mx-auto">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#86868b] mb-3 block">Deployment process</span>
        <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight leading-tight text-[#1d1d1f] mb-8">
          From purchase to live in 15 days.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {[
            { step: 'Step 1', title: 'Discovery call', desc: 'Day 0, free' },
            { step: 'Step 2', title: 'Customisation brief', desc: 'Days 1–2' },
            { step: 'Step 3', title: 'Build and integrate', desc: 'Days 3–12' },
            { step: 'Step 4', title: 'Deploy and handover', desc: 'Days 13–15' }
          ].map((item) => (
            <div key={item.step} className="flex flex-col">
              <div className="text-[#0071e3] font-bold text-[10px] uppercase mb-2">{item.step}</div>
              <h4 className="text-[16px] font-bold text-[#1d1d1f] mb-0.5">{item.title}</h4>
              <p className="text-[#86868b] text-[12px] font-medium">{item.desc}</p>
              <div className="h-px bg-[#d2d2d7]/50 mt-4 w-full hidden md:block"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Dark Section */}
      <section className="bg-[#1d1d1f] py-10 px-6">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight text-white mb-3">Ready to deploy?</h2>
          <p className="text-[#a1a1a6] text-[16px] md:text-[17px] max-w-2xl mb-8">
            Pick a product and tell us about your business. We'll scope the deployment and give you a fixed price within 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="bg-white text-[#1d1d1f] px-6 py-2.5 rounded-full text-[14px] font-bold transition-all hover:bg-opacity-90 active:scale-95">
              Schedule a call
            </Link>
            <button className="border border-white/30 text-white px-6 py-2.5 rounded-full text-[14px] font-bold transition-all hover:bg-white/10 active:scale-95">
              hello@mjxlabs.com
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
