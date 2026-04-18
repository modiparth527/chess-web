import './Blog.css';

const blogPosts = [
  {
    category: 'Tips & Tricks',
    title: 'The Role of a Chess Coach in Enhancing Your Skills',
    excerpt:
      'A chess coach can play a crucial role in your development as a player. Discover how personalized guidance accelerates growth...',
    date: 'April 10, 2026',
  },
  {
    category: 'Tips & Tricks',
    title: 'How to Improve Your Chess Game: Tips for Intermediate Players',
    excerpt:
      'Moving from a beginner to an intermediate chess player requires dedication and strategic thinking. Here are proven methods...',
    date: 'March 28, 2026',
  },
  {
    category: 'Strategy',
    title: 'The Benefits of Learning Chess at a Young Age',
    excerpt:
      'Chess is more than just a game; it\'s a tool for cognitive development. Learn why starting early gives a lifelong advantage...',
    date: 'March 15, 2026',
  },
];

const Blog = () => {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="blog__header reveal">
          <span className="section-label">Our Blog</span>
          <h2 className="section-title">The Chess Chronicles</h2>
          <p className="section-subtitle">
            Uncover the latest and best in the world of chess. Gain inspiration,
            hone your strategy, and always stay a move ahead.
          </p>
        </div>

        <div className="blog__grid reveal">
          {blogPosts.map((post, index) => (
            <article className="blog__card glass-card" key={index}>
              <div className="blog__card-image">
                <div className="blog__card-image-fallback">
                  <span>♟</span>
                </div>
                <span className="blog__category">{post.category}</span>
              </div>
              <div className="blog__card-body">
                <span className="blog__date">{post.date}</span>
                <h3 className="blog__title">{post.title}</h3>
                <p className="blog__excerpt">{post.excerpt}</p>
                <a href="#" className="blog__read-more">
                  Read More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
