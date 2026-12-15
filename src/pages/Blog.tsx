import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      id: 'ai-agents-future',
      title: 'AI Agents: Why your business doesn\'t need a chatbot.',
      category: 'AI Strategy',
      date: 'Oct 12, 2025',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Most companies are building chatbots. We are building agents. Here is why the difference matters for your bottom line.'
    },
    {
      id: 'llm-fine-tuning',
      title: 'Fine-tuning LLMs for industry-specific compliance.',
      category: 'Technical',
      date: 'Sep 28, 2025',
      readTime: '12 min read',
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop',
      excerpt: 'How we achieved 99.8% accuracy in legal document analysis using custom-trained models on private datasets.'
    },
    {
      id: 'whatsapp-automation',
      title: 'The ROI of WhatsApp automation in D2C retail.',
      category: 'Case Study',
      date: 'Aug 15, 2025',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=800&auto=format&fit=crop',
      excerpt: 'A deep dive into how Lusso Global increased direct conversions by 240% using our autonomous sales agent.'
    },
    {
      id: 'future-of-software',
      title: 'Software is eating the world. AI is eating software.',
      category: 'Opinion',
      date: 'Jul 22, 2025',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
      excerpt: 'Why the next generation of software will be built by AI, for AI, and what that means for human engineers.'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body">
      <main className="pt-28 pb-12">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 mb-12">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-secondary mb-3 block">The Lab Notes</span>
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[0.95] tracking-[-0.04em] mb-6 text-on-surface">
            Insights on AI,<br />Engineering, and ROI.
          </h1>
          <p className="text-[1rem] md:text-[1.125rem] text-secondary max-w-2xl leading-relaxed">
            We share our findings from the front lines of AI implementation. No hype, just data and code.
          </p>
        </section>

        {/* Featured Post */}
        <section className="max-w-[1200px] mx-auto px-6 mb-16">
          <Link to={`/blog/${posts[0].id}`} className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-surface-container shadow-lg">
                <img 
                  src={posts[0].image} 
                  alt={posts[0].title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-primary font-bold text-[0.8rem] uppercase tracking-wider mb-3 block">{posts[0].category}</span>
                <h2 className="text-[28px] md:text-[36px] font-bold leading-[1.1] tracking-tight mb-4 group-hover:text-primary transition-colors">
                  {posts[0].title}
                </h2>
                <p className="text-secondary text-[1rem] leading-relaxed mb-6">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-secondary text-[0.8rem]">
                  <span>{posts[0].date}</span>
                  <span className="w-1 h-1 bg-secondary rounded-full"></span>
                  <span>{posts[0].readTime}</span>
                </div>
              </div>
            </div>
          </Link>
        </section>

        {/* Post Grid */}
        <section className="max-w-[1200px] mx-auto px-6 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.slice(1).map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group flex flex-col">
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-surface-container shadow-md">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-primary font-bold text-[0.7rem] uppercase tracking-wider mb-2 block">{post.category}</span>
                <h3 className="text-[1.125rem] font-bold mb-3 leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-secondary text-[0.875rem] leading-relaxed mb-5 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center gap-4 text-secondary text-[0.7rem] uppercase tracking-wider font-bold">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-secondary rounded-full"></span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-on-surface py-12 px-6 rounded-[32px] max-w-[1200px] mx-auto text-center">
          <h2 className="text-[28px] md:text-[36px] font-bold tracking-tight text-white mb-4">Stay ahead of the curve.</h2>
          <p className="text-[#a1a1a6] text-[1rem] max-w-2xl mx-auto mb-8">
            Get our latest insights on AI implementation and engineering delivered to your inbox once a month.
          </p>
          <form className="max-w-md mx-auto flex gap-3">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-[14px] text-white focus:outline-none focus:border-primary transition-colors"
            />
            <button className="bg-primary text-white px-6 py-3 rounded-full text-[14px] font-bold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
