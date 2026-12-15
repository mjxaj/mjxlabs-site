import { Link } from 'react-router-dom';

export default function Work() {
  const projects = [
    {
      id: 'whatsapp-sales-agent',
      title: 'WhatsApp Sales Agent',
      client: 'Lusso Global Retail',
      category: 'AI Automation',
      metric: '240%',
      metricLabel: 'Increase in direct conversions',
      tags: ['GPT-4o', 'Node.js', 'Twilio'],
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1200&auto=format&fit=crop',
      offset: false
    },
    {
      id: 'mediapulse-ai',
      title: 'MediaPulse AI',
      client: 'Zenith Broadcasting',
      category: 'Data Science',
      metric: '89ms',
      metricLabel: 'Global sentiment latency',
      tags: ['PyTorch', 'Kafka', 'React'],
      image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop',
      offset: true
    },
    {
      id: 'ai-integration-suite',
      title: 'AI Integration Suite',
      client: 'Forge Industrial Corp',
      category: 'Enterprise',
      metric: '40%',
      metricLabel: 'OpEx reduction in logistics',
      tags: ['Azure AI', 'Python', 'Kubernetes'],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
      offset: false
    },
    {
      id: 'finflow-predictive',
      title: 'FinFlow Predictive',
      client: 'Aura Capital',
      category: 'Fintech',
      metric: '$1.2B',
      metricLabel: 'Assets optimized quarterly',
      tags: ['Rust', 'TensorFlow', 'GraphQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bbda3865c17d?auto=format&fit=crop&w=1200',
      offset: true
    },
    {
      id: 'healthscan-pro',
      title: 'HealthScan Pro',
      client: 'VitaNova Labs',
      category: 'HealthTech',
      metric: '99.8%',
      metricLabel: 'Diagnostic accuracy rating',
      tags: ['Computer Vision', 'AWS', 'FastAPI'],
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop',
      offset: false
    },
    {
      id: 'logicore-os',
      title: 'LogiCore OS',
      client: 'Global Freight Solutions',
      category: 'Supply Chain',
      metric: '1.5M',
      metricLabel: 'Daily route optimizations',
      tags: ['Go', 'Redis', 'GCP'],
      image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1200&auto=format&fit=crop',
      offset: true
    }
  ];

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f] font-sans">
      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0071e3] mb-4 block">Selected Works</span>
          <h1 className="text-[48px] md:text-[72px] font-display font-bold leading-[1.05] tracking-tight mb-6 text-[#1d1d1f]">
            Engineering results,<br />not just code.
          </h1>
          <p className="text-[18px] md:text-[21px] text-[#515154] max-w-xl leading-relaxed">
            Every engagement listed here is live, delivered, and generating measurable alpha for our partners.
          </p>
        </section>

        {/* Filter Segmented Control */}
        <section className="max-w-[1200px] mx-auto px-6 mb-12">
          <div className="inline-flex p-1 bg-white border border-black/5 rounded-full shadow-sm">
            <button className="px-6 py-2 rounded-full text-[13px] font-bold bg-[#1d1d1f] text-white shadow-md">All Projects</button>
            <button className="px-6 py-2 rounded-full text-[13px] font-bold text-[#515154] hover:text-[#0071e3] transition-all">AI & Automation</button>
            <button className="px-6 py-2 rounded-full text-[13px] font-bold text-[#515154] hover:text-[#0071e3] transition-all">Enterprise</button>
            <button className="px-6 py-2 rounded-full text-[13px] font-bold text-[#515154] hover:text-[#0071e3] transition-all">Fintech</button>
          </div>
        </section>

        {/* Masonry-style Grid */}
        <section className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className={`group cursor-pointer ${project.offset ? 'mt-0 md:mt-20' : ''}`}
              >
                <div className="relative aspect-[16/10] bg-white rounded-[32px] overflow-hidden mb-6 shadow-sm border border-black/5 transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-black/5 group-hover:-translate-y-1">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="px-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0071e3]">{project.category}</span>
                    <span className="text-[#d2d2d7]">·</span>
                    <span className="text-[12px] font-semibold text-[#86868b]">{project.client}</span>
                  </div>
                  <h3 className="text-[28px] font-display font-bold mb-4 tracking-tight group-hover:text-[#0071e3] transition-colors">{project.title}</h3>
                  
                  <div className="flex items-end gap-6 mb-6">
                    <div>
                      <span className="text-[32px] md:text-[40px] font-display font-bold text-[#1d1d1f] leading-none block">{project.metric}</span>
                      <span className="text-[11px] text-[#86868b] font-bold uppercase tracking-wider">{project.metricLabel}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white border border-black/5 rounded-full text-[11px] font-bold text-[#1d1d1f]">{tag}</span>
                    ))}
                  </div>
                  
                  <Link to={`/work/${project.id}`} className="inline-flex items-center text-[#1d1d1f] font-bold text-[15px] group/link">
                    View Case Study 
                    <span className="material-icons ml-1 group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
