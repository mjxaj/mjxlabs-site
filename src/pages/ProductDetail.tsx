import { useParams, Link } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams();

  const productsContent: Record<string, { client: string, services: string, timeline: string, metric: string, metricLabel: string, challenge: string, solution: string, image: string }> = {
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
    'ai-pr-agent': {
      client: 'SeedRound AI',
      services: 'NLP, PR Automation',
      timeline: '4 Weeks',
      metric: '5x',
      metricLabel: 'Increase in press mentions within the first 30 days of deployment.',
      challenge: 'Startups often lack the budget for full-scale PR agencies and struggle to get their news in front of the right journalists at the right time.',
      solution: 'We built an AI PR Agent that autonomously drafts customized press releases and identifies top-tier journalists based on past coverage history, achieving outreach at scale while maintaining a personalized touch.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop'
    },
    'whatsapp-sales-agent': {
      client: 'Lusso Global Retail',
      services: 'AI Automation, NLP',
      timeline: '6 Weeks',
      metric: '240%',
      metricLabel: 'Increase in direct conversions within the first quarter.',
      challenge: 'Lusso Global faced a significant bottleneck in their sales process. High-intent customers reaching out via WhatsApp often had to wait hours for a response from a human agent, leading to high drop-off rates.',
      solution: 'We engineered an autonomous sales agent using GPT-4o that handles the entire sales funnel within WhatsApp. The system qualifies leads, provides personalized product recommendations, and generates secure payment links.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1200&auto=format&fit=crop'
    },
    'ai-sales-agent': {
      client: 'SaaS Scale',
      services: 'B2B Outreach, CRM Automation',
      timeline: '5 Weeks',
      metric: '300%',
      metricLabel: 'Increase in qualified meetings booked per month via automated outreach.',
      challenge: 'Sales teams spend up to 60% of their time on manual outreach and lead qualification instead of focusing on closing high-value deals.',
      solution: 'Our AI Sales Agent automates the entire top-of-funnel process. It identifies ideal prospects, sends contextual messages across multiple channels, and books meetings directly into the team\'s calendar.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop'
    },
    'influencer-outreach-bot': {
      client: 'Glow D2C',
      services: 'Social Media Automation, Tracking',
      timeline: '4 Weeks',
      metric: '10x',
      metricLabel: 'Faster influencer discovery and outreach cycles compared to manual work.',
      challenge: 'Managing influencer relationships at scale is a manual, labor-intensive process that is prone to errors and missed opportunities for high-growth brands.',
      solution: 'We developed a bot that scans social platforms for relevant creators, analyzes their engagement metrics for authenticity, and initiates personalized outreach conversations at scale.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop'
    },
    'fitness-diet-bot': {
      client: 'Flex Fitness',
      services: 'HealthTech, Personalized Nutrition',
      timeline: '6 Weeks',
      metric: '4.8/5',
      metricLabel: 'Average user satisfaction rating for personalized AI nutrition guidance.',
      challenge: 'Most fitness apps provide generic meal plans that don\'t account for individual taste, cultural dietary restrictions, or real-time progress.',
      solution: 'Our Fitness Diet Bot uses conversational AI to understand user preferences and progress in real-time, delivering highly personalized and adaptive nutrition guidance that evolves with the user.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop'
    }
  };

  const product = productsContent[id || ''] || productsContent['mediapulse-ai'];

  return (
    <div className="bg-background text-on-surface font-body pt-28 pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <Link to="/products" className="inline-flex items-center text-secondary hover:text-primary mb-8 transition-colors text-[14px] font-medium">
          <span className="material-icons mr-2 text-[18px]">arrow_back</span>
          Back to Products
        </Link>
        <h1 className="text-[36px] md:text-[48px] font-bold tracking-tight mb-6 capitalize leading-tight">{id?.replace(/-/g, ' ')}</h1>
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-surface-container mb-10 shadow-lg relative">
          <img 
            src={product.image} 
            alt={id} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-[12px] font-bold shadow-lg">
             LIVE SYSTEM
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-[24px] font-bold tracking-tight text-primary">The Challenge</h2>
            <p className="text-secondary text-[1.125rem] leading-relaxed">
              {product.challenge}
            </p>
            <h2 className="text-[24px] font-bold tracking-tight text-primary">Our Solution</h2>
            <p className="text-secondary text-[1.125rem] leading-relaxed">
              {product.solution}
            </p>
            
            {/* CTA inside detail */}
            <div className="bg-[#f5f5f7] p-8 rounded-[24px] border border-[#d2d2d7]/30 mt-12">
              <h3 className="text-[20px] font-bold mb-3 tracking-tight">Interested in this system?</h3>
              <p className="text-[14px] text-secondary mb-6 leading-relaxed">
                We can customize and deploy {id?.replace(/-/g, ' ')} for your business in under 15 days, integrated with your existing workflows.
              </p>
              <Link to="/contact" className="inline-flex items-center bg-[#0071e3] text-white px-6 py-2.5 rounded-full text-[14px] font-bold transition-all hover:bg-[#0077ed] active:scale-95">
                Book a discovery call <span className="material-icons ml-2 text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="space-y-8">
             <div className="p-6 bg-[#0071e3] rounded-2xl text-white shadow-xl">
              <span className="text-[32px] font-bold block mb-1">{product.metric}</span>
              <p className="text-white/80 text-[0.875rem] leading-snug">{product.metricLabel}</p>
            </div>
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Target Industry</h4>
              <p className="font-bold text-[15px]">{product.client}</p>
            </div>
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Core Tech</h4>
              <p className="font-bold text-[15px]">{product.services}</p>
            </div>
            <div className="border-b border-black/5 pb-6">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary mb-3">Deployment Window</h4>
              <p className="font-bold text-[15px]">{product.timeline}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
