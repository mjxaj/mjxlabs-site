import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BlogPost() {
  const { id } = useParams();

  const postsContent: Record<string, { category: string, date: string, readTime: string, content: React.ReactNode, image: string }> = {
    'ai-agents-future': {
      category: 'AI Strategy',
      date: 'Oct 12, 2025',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop',
      content: (
        <>
          <p>
            Most companies today are rushing to build chatbots. They see a text box as the ultimate interface for customer interaction. But at MJX Labs, we believe the era of the simple chatbot is already over. The future belongs to <strong>AI Agents</strong>.
          </p>
          <h2 className="text-[24px] font-bold text-on-surface tracking-tight pt-4">Chatbots vs. Agents</h2>
          <p>
            A chatbot is reactive. It waits for a user to ask a question, searches a database, and returns an answer. An agent, however, is proactive. It doesn't just talk; it <em>acts</em>. It can browse your inventory, check shipping statuses, process refunds, and even negotiate prices—all without human intervention.
          </p>
          <blockquote className="border-l-2 border-primary pl-6 py-2 italic text-[1.25rem] text-on-surface font-medium leading-snug">
            "The next decade will be defined by how we integrate AI into our existing workflows, not just how we build new ones."
          </blockquote>
          <p>
            By shifting from reactive support to proactive agency, businesses can reduce operational costs by up to 60% while simultaneously increasing customer satisfaction. The goal isn't just to talk to your customers; it's to solve their problems in real-time.
          </p>
        </>
      )
    },
    'llm-fine-tuning': {
      category: 'Technical',
      date: 'Sep 28, 2025',
      readTime: '12 min read',
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1200&auto=format&fit=crop',
      content: (
        <>
          <p>
            In highly regulated industries like law, finance, and healthcare, "good enough" isn't an option. Generic LLMs often hallucinate or fail to understand the nuanced terminology required for professional compliance. This is where fine-tuning becomes essential.
          </p>
          <h2 className="text-[24px] font-bold text-on-surface tracking-tight pt-4">Precision Engineering</h2>
          <p>
            We recently completed a project for a major legal firm where we achieved 99.8% accuracy in document analysis. This wasn't achieved through prompt engineering alone. We fine-tuned a custom model on over 500,000 pages of private, anonymized legal records.
          </p>
          <blockquote className="border-l-2 border-primary pl-6 py-2 italic text-[1.25rem] text-on-surface font-medium leading-snug">
            "Generic models are generalists. For enterprise-grade reliability, you need a specialist."
          </blockquote>
          <p>
            The result is a system that understands the difference between a standard clause and a high-risk liability, flagging issues that even senior paralegals might miss.
          </p>
        </>
      )
    },
    'whatsapp-automation': {
      category: 'Case Study',
      date: 'Aug 15, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=1200&auto=format&fit=crop',
      content: (
        <>
          <p>
            WhatsApp is no longer just a messaging app; it's a storefront. For D2C brands, it's often the primary channel for customer engagement. However, managing thousands of conversations manually is impossible to scale.
          </p>
          <h2 className="text-[24px] font-bold text-on-surface tracking-tight pt-4">Scaling the Personal Touch</h2>
          <p>
            Our work with Lusso Global Retail involved building an autonomous sales agent that lives inside WhatsApp. It doesn't just answer FAQs; it qualifies leads, recommends products based on past purchases, and sends secure payment links directly in the chat.
          </p>
          <blockquote className="border-l-2 border-primary pl-6 py-2 italic text-[1.25rem] text-on-surface font-medium leading-snug">
            "Automation shouldn't feel robotic. It should feel like your best salesperson is available 24/7."
          </blockquote>
          <p>
            Within the first three months, Lusso saw a 240% increase in direct conversions and a 40% reduction in customer support tickets.
          </p>
        </>
      )
    },
    'future-of-software': {
      category: 'Opinion',
      date: 'Jul 22, 2025',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
      content: (
        <>
          <p>
            For decades, software has been deterministic. If X happens, do Y. But AI is introducing a probabilistic era of computing. Software is no longer just a set of instructions; it's a set of capabilities that can adapt to context.
          </p>
          <h2 className="text-[24px] font-bold text-on-surface tracking-tight pt-4">The AI-First Architecture</h2>
          <p>
            We are moving toward a world where software builds itself. AI agents will soon be responsible for writing, testing, and deploying the very code they run on. This doesn't mean the end of the engineer; it means the evolution of the engineer into an architect of intelligence.
          </p>
          <blockquote className="border-l-2 border-primary pl-6 py-2 italic text-[1.25rem] text-on-surface font-medium leading-snug">
            "We aren't just building apps anymore; we're building ecosystems of thought."
          </blockquote>
          <p>
            The companies that thrive in this new era will be those that stop thinking about AI as a feature and start thinking about it as the foundation.
          </p>
        </>
      )
    }
  };

  const post = postsContent[id || ''] || postsContent['ai-agents-future'];

  return (
    <div className="bg-background text-on-surface font-body pt-28 pb-16">
      <div className="max-w-[800px] mx-auto px-6">
        <Link to="/blog" className="inline-flex items-center text-secondary hover:text-primary mb-8 transition-colors text-[14px] font-medium">
          <span className="material-icons mr-2 text-[18px]">arrow_back</span>
          Back to Blog
        </Link>
        <span className="text-primary font-bold text-[0.8rem] uppercase tracking-wider mb-3 block">{post.category}</span>
        <h1 className="text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-6 capitalize">{id?.replace(/-/g, ' ')}</h1>
        <div className="flex items-center gap-4 text-secondary text-[0.8rem] mb-8">
          <span>{post.date}</span>
          <span className="w-1 h-1 bg-secondary rounded-full"></span>
          <span>{post.readTime}</span>
        </div>
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-surface-container mb-10 shadow-lg">
          <img 
            src={post.image} 
            alt={id} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="space-y-6 text-secondary text-[1rem] leading-relaxed">
          {post.content}
        </div>
      </div>
    </div>
  );
}
