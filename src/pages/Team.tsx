import { Link } from 'react-router-dom';

export default function Team() {
  return (
    <div className="bg-background text-on-surface font-body">
      <main className="pt-28 pb-10">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#86868b] mb-3 block">About Us</span>
          <h1 className="text-[32px] md:text-[44px] font-bold leading-[1] tracking-tight mb-4 text-[#1d1d1f]">
            Engineering the future<br />of intelligence.
          </h1>
          <p className="text-[16px] md:text-[17px] text-[#424245] max-w-xl leading-relaxed">
            We are a collective of engineers, designers, and strategists from the world's leading technology companies, united by a single mission: to make AI useful.
          </p>
        </section>

        {/* Culture Section */}
        <section className="bg-[#f5f5f7] py-10 px-6">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight mb-4 leading-tight">Engineering first.<br />Everything else second.</h2>
              <p className="text-[#424245] text-[14px] leading-relaxed mb-5">
                We don't have a sales team. We don't have account managers. When you work with MJX Labs, you work directly with the engineers building your systems.
              </p>
              <div className="space-y-3.5">
                {[
                  { title: 'Direct Access', desc: 'No middle-men. Direct Slack access to your lead engineer.' },
                  { title: 'Speed as a Feature', desc: 'We ship daily. You see progress in real-time, not in monthly reports.' },
                  { title: 'Fixed Price, Fixed Scope', desc: 'We don\'t bill by the hour. We bill by the outcome.' }
                ].map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span className="material-icons text-[#0071e3] text-[18px]">check_circle</span>
                    <div>
                      <h4 className="font-bold text-[14px] mb-0.5">{item.title}</h4>
                      <p className="text-[#86868b] text-[12px] font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-[20px] overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop" 
                  alt="Our workspace" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-5 rounded-[12px] shadow-md max-w-[180px] hidden lg:block border border-[#d2d2d7]/30">
                <p className="text-[14px] font-bold mb-1 leading-tight">"We build the things we wish existed."</p>
                <p className="text-[#86868b] text-[9px] uppercase tracking-wider font-bold">— MJX Philosophy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Careers CTA */}
        <section className="max-w-[1200px] mx-auto px-6 py-10 text-center">
          <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight mb-3">Join the lab.</h2>
          <p className="text-[#424245] text-[15px] max-w-2xl mx-auto mb-6">
            We're always looking for exceptional engineers and AI researchers who want to build real-world applications.
          </p>
          <Link to="/contact" className="inline-flex items-center bg-[#1d1d1f] text-white px-6 py-2.5 rounded-full text-[14px] font-bold transition-all hover:opacity-90 active:scale-95">
            View open positions
          </Link>
        </section>
      </main>
    </div>
  );
}
