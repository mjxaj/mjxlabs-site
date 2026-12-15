import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="bg-surface-container-lowest text-on-surface antialiased overflow-x-hidden">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex flex-col justify-center items-start px-6 md:px-20 pt-28 max-w-[1400px] mx-auto">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#86868b] mb-3 block">Services</span>
        <h1 className="text-[36px] md:text-[48px] leading-[1.05] font-bold tracking-tight text-[#1d1d1f] max-w-[800px] mb-4">
          Serious engineering for serious companies.
        </h1>
        <p className="text-[16px] md:text-[17px] text-[#424245] max-w-[560px] leading-relaxed mb-8">
          We build the technical foundations that support global scale. From bespoke AI architectures to resilient enterprise software, our work is defined by precision and performance.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/contact" className="bg-[#0071e3] text-white px-6 py-2.5 rounded-full text-[15px] font-semibold hover:bg-[#0077ed] transition-all flex items-center gap-2 shadow-sm">
            Schedule a Consultation
          </Link>
          <Link to="/methodology" className="text-[#0071e3] px-6 py-2.5 rounded-full text-[15px] font-semibold flex items-center gap-1 group">
            Discover our methodology <span className="material-icons transition-transform group-hover:translate-x-1 text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* Service 1: AI Development */}
      <section className="py-12 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-[28px] md:text-[36px] font-bold leading-tight mb-4 text-[#1d1d1f]">AI Development</h2>
            <div className="space-y-3 text-[15px] text-[#424245] leading-relaxed mb-6">
              <p>We craft custom neural architectures designed to solve domain-specific challenges. Our approach moves beyond generic API calls to build proprietary intelligence assets for your organization.</p>
              <p>From predictive modeling to complex generative workflows, we handle the full lifecycle of model training, fine-tuning, and deployment at production scale.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Custom LLM Fine-tuning",
                "Computer Vision Systems",
                "Predictive Analytics Engines",
                "Natural Language Processing",
                "Reinforcement Learning",
                "Edge AI Optimization",
                "Neural Search Architecture",
                "Data Pipeline Engineering"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#1d1d1f] font-medium text-[13px]">
                  <span className="material-icons text-[#0071e3] text-[16px]">check_circle</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2 h-[320px] md:h-[400px] rounded-[20px] overflow-hidden bg-[#f5f5f7]">
            <img 
              className="w-full h-full object-cover grayscale opacity-90" 
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Service 2: Software Development */}
      <section className="py-12 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="h-[320px] md:h-[400px] rounded-[20px] overflow-hidden bg-white">
            <img 
              className="w-full h-full object-cover grayscale" 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-[28px] md:text-[36px] font-bold leading-tight mb-4 text-[#1d1d1f]">Software Development</h2>
            <div className="space-y-3 text-[15px] text-[#424245] leading-relaxed mb-6">
              <p>We build resilient systems that don't just work—they excel under pressure. Our software engineering team prioritizes clean architecture, type safety, and extreme performance.</p>
              <p>Whether it's a high-frequency trading platform or a mission-critical logistics system, we write code that is maintainable, scalable, and secure from day one.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Cloud-Native Microservices",
                "Distributed Systems Design",
                "Real-time Backend Engines",
                "Performance Optimization",
                "API Strategy & Design",
                "Legacy System Modernization",
                "Enterprise Security Audits",
                "CI/CD Pipeline Engineering"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#1d1d1f] font-medium text-[13px]">
                  <span className="material-icons text-[#0071e3] text-[16px]">check_circle</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service 3: AI Integration */}
      <section className="py-12 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-[28px] md:text-[36px] font-bold leading-tight mb-4 text-[#1d1d1f]">AI Integration</h2>
            <div className="space-y-3 text-[15px] text-[#424245] leading-relaxed mb-6">
              <p>Seamlessly bridging the gap between raw AI potential and existing enterprise workflows. We don't just add AI; we weave it into the fabric of your business operations.</p>
              <p>Our integration strategy focuses on creating cognitive workflows where human expertise is augmented by machine precision, reducing friction and maximizing ROI.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Custom RAG Implementations",
                "Semantic Search Layers",
                "CRM & ERP AI Augmentation",
                "Vector Database Setup",
                "Multi-modal Orchestration",
                "Cognitive Data Enrichment",
                "Automated Quality Control",
                "Low-latency Inference APIs"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#1d1d1f] font-medium text-[13px]">
                  <span className="material-icons text-[#0071e3] text-[16px]">check_circle</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2 h-[320px] md:h-[400px] rounded-[20px] overflow-hidden bg-[#f5f5f7]">
            <img 
              className="w-full h-full object-cover grayscale" 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Service 4: AI Automation */}
      <section className="py-12 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div className="h-[320px] md:h-[400px] rounded-[20px] overflow-hidden bg-white">
            <img 
              className="w-full h-full object-cover grayscale" 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-[28px] md:text-[36px] font-bold leading-tight mb-4 text-[#1d1d1f]">AI Automation</h2>
            <div className="space-y-3 text-[15px] text-[#424245] leading-relaxed mb-6">
              <p>Unlocking human potential by automating the mundane. We design agentic systems that can reason, plan, and execute complex business processes with minimal intervention.</p>
              <p>Our automation engines go beyond simple triggers, utilizing intelligent decision-making logic to handle exceptions and optimize workflows in real-time.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "Autonomous AI Agents",
                "Workflow Decision Engines",
                "Document Intelligence Bots",
                "RPA with Cognitive Vision",
                "Self-healing Infrastructure",
                "Automated Content Pipelines",
                "Adaptive Resource Scaling",
                "Predictive Maintenance Bots"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#1d1d1f] font-medium text-[13px]">
                  <span className="material-icons text-[#0071e3] text-[16px]">check_circle</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-12 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-[28px] md:text-[36px] font-bold text-center mb-8 text-[#1d1d1f]">We work with the tools that matter.</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Python", "PyTorch", "Rust", "TypeScript", "Go", "TensorFlow", "AWS", "Azure AI", "NVIDIA CUDA", "Kubernetes", "PostgreSQL", "OpenAI API", "LangChain", "Pinecone"
            ].map((tool) => (
              <span key={tool} className="px-4 py-1.5 rounded-full bg-[#f5f5f7] text-[#1d1d1f] font-medium text-[13px] hover:bg-[#e8e8ed] transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-12 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[800px] mb-8">
            <h2 className="text-[28px] md:text-[36px] font-bold text-[#1d1d1f] mb-3">How we engage.</h2>
            <p className="text-[16px] text-[#424245]">Flexible partnership models tailored to your project's scope and complexity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-[20px] shadow-sm">
              <span className="material-icons text-[#0071e3] text-[24px] mb-4">rocket_launch</span>
              <h3 className="text-[20px] font-bold mb-2 text-[#1d1d1f]">Project-Based</h3>
              <p className="text-[#424245] text-[14px] leading-relaxed">Fixed-scope engineering for defined outcomes. Perfect for MVP builds or specific AI integration modules.</p>
            </div>
            <div className="bg-white p-6 rounded-[20px] shadow-sm">
              <span className="material-icons text-[#0071e3] text-[24px] mb-4">groups</span>
              <h3 className="text-[20px] font-bold mb-2 text-[#1d1d1f]">Retained Team</h3>
              <p className="text-[#424245] text-[14px] leading-relaxed">Embed our engineers into your existing workflow for continuous development and long-term scaling.</p>
            </div>
            <div className="bg-white p-6 rounded-[20px] shadow-sm">
              <span className="material-icons text-[#0071e3] text-[24px] mb-4">psychology</span>
              <h3 className="text-[20px] font-bold mb-2 text-[#1d1d1f]">Advisory</h3>
              <p className="text-[#424245] text-[14px] leading-relaxed">Strategic technical consulting, architecture reviews, and AI readiness audits for executive teams.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
