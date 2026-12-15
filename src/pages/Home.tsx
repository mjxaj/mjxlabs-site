import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f] font-sans overflow-x-hidden">
      {/* Section 1: Hero */}
      <section className="relative pt-32 pb-20 px-6 max-w-[1200px] mx-auto overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#0071e3] uppercase mb-6 block">
            The New Standard in Enterprise AI
          </span>
          <h1 className="text-[44px] md:text-[84px] leading-[1.05] font-display font-bold tracking-tight text-[#1d1d1f] mb-8 max-w-4xl mx-auto">
            Infrastructure for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0071e3] to-[#00c6ff]">Intelligence Era.</span>
          </h1>
          <p className="text-[17px] md:text-[21px] text-[#515154] max-w-[700px] mx-auto mb-10 font-normal leading-relaxed">
            Engineering resilient, high-availability intelligence that transforms how modern enterprises operate. From proprietary LLMs to fully autonomous supply chains.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
            <Link to="/contact" className="w-full sm:w-auto bg-[#1d1d1f] text-white px-8 py-4 rounded-full text-[16px] font-semibold hover:bg-black transition-all shadow-xl shadow-black/5">
              Start your deployment
            </Link>
            <Link to="/work" className="group flex items-center gap-2 text-[#0071e3] font-semibold text-[16px] hover:underline">
              See the projects <span className="material-icons transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
        </motion.div>
        
        {/* Trusted By - Styled instead of grey blocks */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 mb-24 grayscale">
          <span className="font-display font-black text-xl tracking-tighter">FINFLOW</span>
          <span className="font-display font-medium text-lg tracking-[0.2em]">VITANOVA</span>
          <span className="font-display font-bold text-xl italic">AURA_CAP</span>
          <span className="font-display font-light text-2xl tracking-widest">LOGICORE</span>
          <span className="font-display font-extrabold text-xl">MJX_PRIME</span>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full aspect-[21/9] rounded-[32px] overflow-hidden relative shadow-2xl bg-black border border-white/10"
        >
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover opacity-80"
            poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200"
          >
            <source src="https://cdn.pixabay.com/video/2020/05/25/40131-425126154_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#fbfbfd] via-transparent to-transparent opacity-40"></div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-8 border-y border-[#d2d2d7]/30">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            <div className="text-center md:border-r border-[#d2d2d7]/50">
              <div className="text-[28px] md:text-[40px] font-bold text-[#1d1d1f] mb-0.5 tracking-tight">500M+</div>
              <div className="text-[9px] font-bold text-[#86868b] uppercase tracking-[0.1em]">Requests Handled Daily</div>
            </div>
            <div className="text-center md:border-r border-[#d2d2d7]/50">
              <div className="text-[28px] md:text-[40px] font-bold text-[#1d1d1f] mb-0.5 tracking-tight">99.9%</div>
              <div className="text-[9px] font-bold text-[#86868b] uppercase tracking-[0.1em]">Infrastructure Uptime</div>
            </div>
            <div className="text-center md:border-r border-[#d2d2d7]/50">
              <div className="text-[28px] md:text-[40px] font-bold text-[#1d1d1f] mb-0.5 tracking-tight">45+</div>
              <div className="text-[9px] font-bold text-[#86868b] uppercase tracking-[0.1em]">Enterprise Deployments</div>
            </div>
            <div className="text-center">
              <div className="text-[28px] md:text-[40px] font-bold text-[#1d1d1f] mb-0.5 tracking-tight">$1.2B</div>
              <div className="text-[9px] font-bold text-[#86868b] uppercase tracking-[0.1em]">Value Secured For Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Split Visual - Enterprise AI */}
      <section className="py-20 md:py-32 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#0071e3] font-bold text-[11px] tracking-[0.2em] uppercase mb-4 block">Architectural Rigor</span>
            <h2 className="text-[36px] md:text-[56px] leading-[1.1] font-display font-bold text-[#1d1d1f] mb-8 tracking-tight">Reliable Intelligence at Global Scale.</h2>
            <p className="text-[17px] md:text-[19px] text-[#515154] leading-relaxed mb-10">
              We bridge the gap between experimental AI and bulletproof production environments. Our laboratory specializes in deploying high-concurrency neural networks and resilient data pipelines with surgical precision.
            </p>
            <Link to="/methodology" className="group inline-flex items-center gap-3 bg-white border border-[#d2d2d7] px-6 py-3 rounded-full text-[#1d1d1f] font-bold text-[15px] hover:border-[#86868b] transition-all">
              Our Methodology <span className="material-icons transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-[32px] overflow-hidden aspect-[4/5] md:aspect-square shadow-2xl">
              <img 
                alt="Architecture" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Bento Services */}
      <section className="bg-white py-24 md:py-32 px-6 border-y border-black/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="text-[32px] md:text-[48px] font-display font-bold tracking-tight text-center">Core Capabilities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fbfbfd] p-10 rounded-[32px] border border-black/5 flex flex-col justify-between hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div>
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#0071e3] transition-colors">
                  <span className="material-icons text-[#0071e3] group-hover:text-white">hub</span>
                </div>
                <h3 className="text-[22px] font-display font-bold mb-4">LLM Infrastructure</h3>
                <p className="text-[#515154] text-[15px] leading-relaxed">Productionizing foundational models with custom fine-tuning and secure private cloud RAG pipelines.</p>
              </div>
            </div>
            <div className="bg-[#fbfbfd] p-10 rounded-[32px] border border-black/5 flex flex-col justify-between md:col-span-2 hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#0071e3] transition-colors">
                    <span className="material-icons text-[#0071e3] group-hover:text-white">settings_suggest</span>
                  </div>
                  <h3 className="text-[22px] font-display font-bold mb-4">Agentic Automation</h3>
                  <p className="text-[#515154] text-[15px] leading-relaxed">Removing human bottlenecks from terminal workflows through intelligent, self-correcting agentic architectures.</p>
                </div>
                <div className="h-48 rounded-2xl overflow-hidden bg-black/5 border border-black/5">
                  <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800" className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Testimonial 1 */}
      <section className="py-12 md:py-16 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <p className="text-[22px] md:text-[28px] italic font-medium text-[#1d1d1f] leading-[1.2] tracking-tight mb-4">
            "MJX Labs didn't just give us a tool; they redefined our entire backend philosophy. Their architectural rigor is unmatched in the AI space today."
          </p>
          <p className="text-[#86868b] font-bold tracking-[0.1em] uppercase text-[10px]">Chief Technology Officer, Global Logistics Corp</p>
        </div>
      </section>

      {/* Section 5: Featured Projects */}
      <section className="bg-[#f5f5f7] py-12 md:py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-[#0071e3] font-bold text-[10px] tracking-[0.15em] uppercase mb-2 block">Case Studies</span>
              <h2 className="text-[32px] md:text-[48px] font-bold tracking-tight">Featured Projects</h2>
            </div>
            <Link to="/work" className="text-[#0071e3] font-bold hover:underline mb-2 text-[15px] flex items-center gap-1">View all <span className="material-icons text-[16px]">arrow_forward</span></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-[20px] overflow-hidden mb-4 bg-white shadow-sm">
                <img 
                  alt="Project 1" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[#86868b] text-[11px] font-bold mb-1 uppercase tracking-wider">Fintech · AI Integration</p>
              <h4 className="text-[20px] font-bold group-hover:text-[#0071e3] transition-colors tracking-tight">Neural Risk Assessment Engine for Tier-1 Banking</h4>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-[20px] overflow-hidden mb-4 bg-white shadow-sm">
                <img 
                  alt="Project 2" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=800&auto=format&fit=crop"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[#86868b] text-[11px] font-bold mb-1 uppercase tracking-wider">Logistics · Automation</p>
              <h4 className="text-[20px] font-bold group-hover:text-[#0071e3] transition-colors tracking-tight">Autonomous Supply Chain Routing for Global Retailer</h4>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-[21/9] rounded-[20px] overflow-hidden shadow-sm"
          >
            <img 
              alt="Project 3" 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="mt-4">
            <p className="text-[#86868b] text-[11px] font-bold mb-1 uppercase tracking-wider">Healthcare · Data Strategy</p>
            <h4 className="text-[20px] font-bold text-[#0071e3] tracking-tight">HIPAA-Compliant Patient Insight Platform</h4>
          </div>
        </div>
      </section>

      {/* Section 6: How we work */}
      <section className="py-8 md:py-10 px-6 max-w-[1200px] mx-auto overflow-hidden">
        <h2 className="text-[24px] md:text-[32px] font-bold tracking-tight mb-3 text-[#1d1d1f]">How we work</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-4">
          {[
            { num: '1', title: 'Audit', text: 'Deep tech stack audit to identify high-leverage AI opportunities.' },
            { num: '2', title: 'Prototype', text: 'Rapid deployment of intelligence layers to prove core assumptions.' },
            { num: '3', title: 'Build', text: 'Production-grade infrastructure focused on resilience and latency.' },
            { num: '4', title: 'Growth', text: 'Continuous monitoring ensures systems evolve with your business.' }
          ].map((item) => (
            <div key={item.num} className="relative pt-4">
              <span className="text-[64px] font-bold text-black/[0.03] leading-none absolute -top-4 left-0 -z-10 select-none">
                {item.num}
              </span>
              <h4 className="text-[16px] font-bold mb-1 text-[#1d1d1f] relative z-10">
                {item.title}
              </h4>
              <p className="text-[#424245] leading-relaxed text-[13px] relative z-10">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Testimonial 2 */}
      <section className="bg-[#f5f5f7] py-12 md:py-16 px-6">
        <div className="max-w-[900px] mx-auto bg-white rounded-[24px] p-8 md:p-12 text-center shadow-sm">
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} className="material-icons text-[#0071e3] fill-current text-[18px]">star</span>
            ))}
          </div>
          <p className="text-[22px] md:text-[28px] font-medium text-[#1d1d1f] leading-[1.3] tracking-tight mb-8">
            "MJX Labs has been instrumental in our transition to an AI-first organization. Their deep technical expertise in LLM fine-tuning and vector databases saved us months of R&D."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#f5f5f7]">
              <img src="https://i.pravatar.cc/150?u=david" alt="David Henderson" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <p className="font-bold text-[16px]">David Henderson</p>
              <p className="text-[#86868b] text-[12px]">VP of Engineering, DataCore Systems</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Engagement Models */}
      <section className="py-8 md:py-12 px-6 max-w-[1100px] mx-auto">
        <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight text-center mb-8 text-[#1d1d1f]">Engagement Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Strategic Pilot */}
          <div className="bg-white border border-[#0071e3]/10 rounded-[16px] p-5 flex flex-col h-full transition-all hover:border-[#0071e3]/30">
            <h3 className="text-[18px] font-bold mb-2 text-[#1d1d1f]">Strategic Pilot</h3>
            <p className="text-[#424245] text-[13px] leading-relaxed mb-4">Proof-of-concept sprint focused on a single high-impact use case. 6-8 week delivery.</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4 flex-1">
              {['Tech audit', 'Working prototype', 'ROI analysis'].map((item, idx) => (
                <span key={item} className="flex items-center gap-1.5 text-[#1d1d1f] font-medium text-[12px]">
                  <span className="material-icons text-[#0071e3] text-[13px]">check_circle</span>
                  {item}
                  {idx < 2 && <span className="text-[#d2d2d7] ml-1">·</span>}
                </span>
              ))}
            </div>
            <button className="w-full border-2 border-[#0071e3] text-[#0071e3] py-2 rounded-full font-bold text-[13px] hover:bg-[#0071e3] hover:text-white transition-all">Inquire now</button>
          </div>
          
          {/* Full Ecosystem */}
          <div className="bg-[#0071e3] rounded-[16px] p-5 flex flex-col text-white relative shadow-[0_20px_40px_-12px_rgba(0,113,227,0.2)] scale-105 z-10 h-[102%]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffcc00] text-[#1d1d1f] px-3 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest shadow-sm">Most Common</div>
            <h3 className="text-[18px] font-bold mb-2">Full Ecosystem</h3>
            <p className="text-white/90 text-[13px] leading-relaxed mb-4">End-to-end design, build, and integration of enterprise-wide AI systems and pipelines.</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4 flex-1">
              {['Proprietary LLMs', 'API Infrastructure', 'Internal Tooling'].map((item, idx) => (
                <span key={item} className="flex items-center gap-1.5 font-medium text-[12px]">
                  <span className="material-icons text-white text-[13px]">check_circle</span>
                  {item}
                  {idx < 2 && <span className="text-white/30 ml-1">·</span>}
                </span>
              ))}
            </div>
            <button className="w-full bg-white text-[#0071e3] py-2 rounded-full font-bold text-[13px] hover:bg-white/90 transition-all shadow-md">Start project</button>
          </div>

          {/* Embedded Lab */}
          <div className="bg-white border border-[#0071e3]/5 rounded-[16px] p-5 flex flex-col h-full shadow-sm transition-all hover:border-[#0071e3]/20">
            <h3 className="text-[18px] font-bold mb-2 text-[#1d1d1f]">Embedded Lab</h3>
            <p className="text-[#424245] text-[13px] leading-relaxed mb-4">Dedicated team of MJX engineers working as an extension of your internal R&D team.</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4 flex-1">
              {['Scalable team size', 'IP ownership', 'Ongoing R&D'].map((item, idx) => (
                <span key={item} className="flex items-center gap-1.5 text-[#1d1d1f] font-medium text-[12px]">
                  <span className="material-icons text-[#0071e3] text-[13px]">check_circle</span>
                  {item}
                  {idx < 2 && <span className="text-[#d2d2d7] ml-1">·</span>}
                </span>
              ))}
            </div>
            <button className="w-full border-2 border-[#0071e3] text-[#0071e3] py-2 rounded-full font-bold text-[13px] hover:bg-[#0071e3] hover:text-white transition-all">Learn more</button>
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="px-6 py-8">
        <div className="max-w-[1200px] mx-auto bg-[#1d1d1f] rounded-[24px] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-[28px] md:text-[40px] font-bold mb-3 tracking-tight">Ready to automate your future?</h2>
            <p className="text-white/60 text-[15px] md:text-[17px] mb-8 max-w-[560px] mx-auto leading-relaxed">
              Join the ranks of enterprises using MJX Labs to secure their competitive edge.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="bg-[#0071e3] text-white px-6 py-3 rounded-full text-[15px] font-bold hover:bg-[#0077ed] transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                Schedule a consultation
              </Link>
              <button className="bg-white/10 text-white px-6 py-3 rounded-full text-[15px] font-bold hover:bg-white/20 transition-all active:scale-95 border border-white/10">
                Download capabilities deck
              </button>
            </div>
          </div>
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0071e3]/15 to-transparent pointer-events-none"></div>
        </div>
      </section>
    </div>
  );
}
