import { useParams, Link } from 'react-router-dom';

export default function ProjectDetail() {
  const { id } = useParams();

  const projectsContent: Record<string, { client: string, services: string, timeline: string, metric: string, metricLabel: string, challenge: string, solution: string, image: string }> = {
    'whatsapp-sales-agent': {
      client: 'Lusso Global Retail',
      services: 'AI Automation, NLP',
      timeline: '6 Weeks',
      metric: '240%',
      metricLabel: 'Increase in direct conversions within the first quarter.',
      challenge: 'Lusso Global faced a significant bottleneck in their sales process. High-intent customers reaching out via WhatsApp often had to wait hours for a response from a human agent, leading to high drop-off rates and lost revenue.',
      solution: 'We engineered an autonomous sales agent using GPT-4o that handles the entire sales funnel within WhatsApp. The system qualifies leads, provides personalized product recommendations based on real-time inventory, and generates secure payment links, allowing customers to complete purchases without ever leaving the chat.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1200&auto=format&fit=crop'
    },
    'mediapulse-ai': {
      client: 'Zenith Broadcasting',
      services: 'Data Science, Real-time Systems',
      timeline: '10 Weeks',
      metric: '89ms',
      metricLabel: 'Global sentiment latency, enabling real-time broadcast adjustments.',
      challenge: 'Zenith Broadcasting needed to monitor global audience sentiment during live events to adjust their broadcast strategy on the fly. Existing solutions had latencies of several minutes, making them useless for live decision-making.',
      solution: 'We built a high-performance data pipeline using Kafka and custom-trained PyTorch models. By optimizing the inference engine for sub-100ms latency, we enabled Zenith to track sentiment shifts across millions of social media posts in real-time, directly informing their live production cues.',
      image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop'
    },
    'ai-integration-suite': {
      client: 'Forge Industrial Corp',
      services: 'Enterprise AI, IoT Integration',
      timeline: '14 Weeks',
      metric: '40%',
      metricLabel: 'Reduction in operational costs through predictive maintenance.',
      challenge: 'Forge Industrial struggled with siloed data across decades-old legacy systems. This lack of visibility led to frequent equipment failures and inefficient maintenance schedules that cost the company millions in downtime.',
      solution: 'We deployed a unified AI integration suite that bridges legacy IoT sensors with a modern data layer. Using predictive analytics, the system now identifies potential equipment failures up to 72 hours before they occur, allowing for proactive maintenance and a massive reduction in unplanned downtime.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'
    },
    'finflow-predictive': {
      client: 'Aura Capital',
      services: 'Fintech, Predictive Modeling',
      timeline: '12 Weeks',
      metric: '$1.2B',
      metricLabel: 'Assets optimized quarterly with a 15% increase in risk-adjusted returns.',
      challenge: 'Aura Capital required a more robust way to assess market risk in high-frequency environments. Manual assessments were too slow and prone to human error, especially during periods of high market volatility.',
      solution: 'We developed a Rust-based predictive engine that processes market data in real-time. By leveraging reinforcement learning, the system identifies emerging risk patterns and automatically adjusts portfolio allocations to mitigate potential losses while capturing upside opportunities.',
      image: 'https://images.unsplash.com/photo-1551288049-bbda3865c17d?auto=format&fit=crop&w=1200'
    },
    'healthscan-pro': {
      client: 'VitaNova Labs',
      services: 'HealthTech, Computer Vision',
      timeline: '16 Weeks',
      metric: '99.8%',
      metricLabel: 'Diagnostic accuracy rating, significantly reducing false negatives.',
      challenge: 'Radiologists at VitaNova Labs were overwhelmed by the volume of diagnostic scans, leading to burnout and potential delays in critical patient care. They needed a way to prioritize urgent cases without sacrificing accuracy.',
      solution: 'We built a computer vision system that pre-screens medical imaging in real-time. The AI flags anomalies with 99.8% accuracy, automatically escalating high-risk cases to the top of the radiologist\'s queue and providing heatmaps of areas requiring immediate attention.',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop'
    },
    'logicore-os': {
      client: 'Global Freight Solutions',
      services: 'Supply Chain, Reinforcement Learning',
      timeline: '20 Weeks',
      metric: '1.5M',
      metricLabel: 'Daily route optimizations, saving $4.2M in annual fuel costs.',
      challenge: 'Global Freight Solutions operated a massive fleet with highly inefficient routing logic. Static routes failed to account for real-time variables like traffic, weather, and fuel price fluctuations, leading to excessive fuel consumption.',
      solution: 'We engineered LogiCore OS, a reinforcement learning agent that optimizes thousands of delivery routes every second. The system dynamically adjusts paths based on live data feeds, ensuring the most efficient delivery sequence and significantly reducing the company\'s carbon footprint and operational costs.',
      image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1200&auto=format&fit=crop'
    }
  };

  const project = projectsContent[id || ''] || projectsContent['whatsapp-sales-agent'];

  return (
    <div className="bg-background text-on-surface font-body pt-28 pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <Link to="/work" className="inline-flex items-center text-secondary hover:text-primary mb-8 transition-colors text-[14px] font-medium">
          <span className="material-icons mr-2 text-[18px]">arrow_back</span>
          Back to Work
        </Link>
        <h1 className="text-[36px] md:text-[48px] font-bold tracking-tight mb-6 capitalize leading-tight">{id?.replace(/-/g, ' ')}</h1>
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-surface-container mb-10 shadow-lg">
          <img 
            src={project.image} 
            alt={id} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-[24px] font-bold tracking-tight">The Challenge</h2>
            <p className="text-secondary text-[1rem] leading-relaxed">
              {project.challenge}
            </p>
            <h2 className="text-[24px] font-bold tracking-tight">Our Solution</h2>
            <p className="text-secondary text-[1rem] leading-relaxed">
              {project.solution}
            </p>
          </div>
          <div className="space-y-8">
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Client</h4>
              <p className="font-bold text-[15px]">{project.client}</p>
            </div>
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Services</h4>
              <p className="font-bold text-[15px]">{project.services}</p>
            </div>
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Timeline</h4>
              <p className="font-bold text-[15px]">{project.timeline}</p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-xl border border-black/5 shadow-sm">
              <span className="text-[32px] font-bold text-primary block mb-1">{project.metric}</span>
              <p className="text-secondary text-[0.8125rem] leading-snug">{project.metricLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
