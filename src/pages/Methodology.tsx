export default function Methodology() {
  const steps = [
    {
      id: '01',
      title: 'Discovery & Audit',
      duration: 'Day 1–3',
      desc: 'We audit your existing data, workflows, and tech stack to identify high-impact AI opportunities with the lowest implementation risk.',
      image: 'https://images.unsplash.com/photo-1454165833767-131f7269396d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '02',
      title: 'Strategic Scoping',
      duration: 'Day 4–7',
      desc: 'We define the system architecture, select the right models (GPT-4, Claude, Llama), and provide a fixed-price proposal with clear KPIs.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '03',
      title: 'Rapid Engineering',
      duration: 'Day 8–21',
      desc: 'Our engineers build the core system, fine-tune models, and integrate with your existing APIs. You see progress in real-time via Slack.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: '04',
      title: 'Deployment & Scaling',
      duration: 'Day 22–30',
      desc: 'We deploy the system to production, monitor performance, and provide a comprehensive handover. We stay on for 30 days of post-launch support.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body">
      <main className="pt-28 pb-12">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-12">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-secondary mb-3 block">Our Methodology</span>
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[0.95] tracking-[-0.04em] mb-6 text-on-surface">
            From zero to live<br />in 30 days.
          </h1>
          <p className="text-[1rem] md:text-[1.125rem] text-secondary max-w-2xl leading-relaxed">
            We don't believe in long-term R&D. We believe in shipping. Our methodology is designed for speed, security, and measurable ROI.
          </p>
        </section>

        {/* Timeline Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-16">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-black/10 hidden md:block"></div>

            <div className="space-y-12">
              {steps.map((step) => (
                <div key={step.id} className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-10 items-start">
                  {/* Circle on Line */}
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-primary hidden md:block"></div>
                  
                  <div className="flex-1">
                    <span className="text-primary font-bold text-[1rem] mb-1.5 block">{step.id}</span>
                    <h3 className="text-[1.5rem] font-bold tracking-tight mb-3">{step.title}</h3>
                    <span className="inline-block px-3 py-1 bg-surface-container-low rounded-full text-[0.8rem] font-medium text-on-surface mb-4">{step.duration}</span>
                    <p className="text-secondary text-[1rem] leading-relaxed max-w-xl">
                      {step.desc}
                    </p>
                  </div>
                  <div className="flex-1 w-full aspect-video rounded-2xl overflow-hidden bg-surface-container-high shadow-lg">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="bg-on-surface py-12 px-6 rounded-[32px] max-w-[1200px] mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight text-white mb-4">Our Core Principles</h2>
            <p className="text-[#a1a1a6] text-[1rem] max-w-2xl mx-auto">
              How we work is as important as what we build.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'bolt', title: 'Speed as a Feature', desc: 'We ship daily. You see progress in real-time, not in monthly reports.' },
              { icon: 'security', title: 'Security First', desc: 'Your data never leaves your infrastructure. We build on your cloud, your terms.' },
              { icon: 'trending_up', title: 'ROI Driven', desc: 'If we can\'t prove the ROI in 90 days, we won\'t build it.' }
            ].map((principle) => (
              <div key={principle.title} className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <span className="material-icons text-primary text-[32px] mb-4">{principle.icon}</span>
                <h4 className="text-white text-[1.25rem] font-bold mb-3">{principle.title}</h4>
                <p className="text-[#a1a1a6] text-[0.95rem] leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-[1200px] mx-auto px-6 py-12 text-center">
          <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight mb-4">Ready to start?</h2>
          <p className="text-secondary text-[1rem] max-w-2xl mx-auto mb-8">
            We're currently accepting 2 new projects for next month.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="bg-on-surface text-white px-8 py-3.5 rounded-full text-[16px] font-semibold transition-all hover:opacity-90 active:scale-95">
              Book a discovery call
            </button>
            <button className="border border-black/20 text-on-surface px-8 py-3.5 rounded-full text-[16px] font-semibold transition-all hover:bg-black/5 active:scale-95">
              Download our process PDF
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
