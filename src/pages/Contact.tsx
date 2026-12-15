import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string, help?: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.service) {
      setSubmitStatus({ type: 'error', message: 'Please select a service you are interested in.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/hello@mjxlabs.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, _subject: 'New MJX Labs lead: ' + formData.name, _template: 'table', _captcha: 'false' }),
      });
      const data: any = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Thank you for your message. We will get back to you within 24 hours.' });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
          service: ''
        });
      } else {
        setSubmitStatus({ 
          type: 'error', 
          message: data.error || 'Failed to send message. Please try again later.',
          help: data.googleHelp
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus({ type: 'error', message: 'An unexpected error occurred. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body">
      <main className="pt-28 pb-12">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-12">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-secondary mb-3 block">Get in touch</span>
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[0.95] tracking-[-0.04em] mb-6 text-on-surface">
            Let's build<br />something useful.
          </h1>
          <p className="text-[1rem] md:text-[1.125rem] text-secondary max-w-2xl leading-relaxed">
            Whether you have a specific project in mind or just want to explore what's possible with AI, we're here to help.
          </p>
        </section>

        {/* Contact Grid */}
        <section className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-surface-container-low p-6 rounded-[32px] border border-black/5">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    placeholder="John Doe"
                    className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors text-[14px]"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    placeholder="john@company.com"
                    className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors text-[14px]"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    placeholder="+91 98765 43210"
                    className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors text-[14px]"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Company Name *</label>
                  <input 
                    type="text" 
                    id="company" 
                    required
                    placeholder="Acme Corp"
                    className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors text-[14px]"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="service" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Interested In *</label>
                <select 
                  id="service" 
                  required
                  className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors appearance-none text-[14px]"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="" disabled>Select a service</option>
                  <option value="AI Development">AI Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="AI Integration">AI Integration</option>
                  <option value="AI Automation">AI Automation</option>
                  <option value="Custom Product">Custom Product</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[0.7rem] font-bold uppercase tracking-wider text-secondary">Message *</label>
                <textarea 
                  id="message" 
                  rows={3}
                  required
                  placeholder="Tell us about your project..."
                  className="bg-transparent border-b border-black/10 py-1.5 focus:outline-none focus:border-primary transition-colors resize-none text-[14px]"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-on-surface text-white py-3 rounded-full text-[15px] font-bold hover:opacity-90 transition-opacity active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {submitStatus && (
                <div className={`p-4 rounded-xl text-[13px] font-medium ${submitStatus.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  <p>{submitStatus.message}</p>
                  {submitStatus.help && (
                    <p className="mt-1.5 text-[12px] opacity-90 leading-relaxed font-normal">{submitStatus.help}</p>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Info */}
          <div className="space-y-10 py-4">
            <div>
              <h3 className="text-[1.125rem] font-bold mb-3">Contact Information</h3>
              <div className="space-y-2.5">
                <p className="flex items-center gap-3 text-secondary text-[14px]">
                  <span className="material-icons text-primary text-[18px]">mail</span>
                  hello@mjxlabs.com
                </p>
                <p className="flex items-center gap-3 text-secondary text-[14px]">
                  <span className="material-icons text-primary text-[18px]">location_on</span>
                  VEUJ INFOTECH PRIVATE LIMITED (MJX Labs), World Trade Center, Kharadi, Pune, Maharashtra, India
                </p>
                <a 
                  href="https://wa.me/919226167634?text=Hi%20MJX%20Labs%2C%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20development%20services." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-secondary text-[14px] hover:text-primary transition-colors"
                >
                  <span className="material-icons text-primary text-[18px]">chat</span>
                  WhatsApp: +91 92261 67634
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-[1.125rem] font-bold mb-3">Our Process</h3>
              <div className="space-y-5">
                {[
                  { step: '01', title: 'Discovery', desc: 'We discuss your goals and identify the best AI opportunities.' },
                  { step: '02', title: 'Scoping', desc: 'We provide a fixed-price proposal with a clear timeline.' },
                  { step: '03', title: 'Execution', desc: 'We build, test, and deploy your system in record time.' }
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="text-[1rem] font-bold text-primary opacity-30">{item.step}</span>
                    <div>
                      <h4 className="font-bold mb-0.5 text-[14px]">{item.title}</h4>
                      <p className="text-secondary text-[12px]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-high p-5 rounded-2xl">
              <h4 className="font-bold mb-1 text-[14px]">Need immediate support?</h4>
              <p className="text-secondary text-[12px] mb-3">Existing clients can reach their lead engineer directly via Slack 24/7.</p>
              <a href="https://dashboard.mjxlabs.com" className="text-primary font-bold text-[11px] uppercase tracking-wider hover:underline flex items-center gap-1">Client Login <span className="material-icons text-[14px]">arrow_forward</span></a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
