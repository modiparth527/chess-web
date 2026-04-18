import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Background decorations */}
      <div className="hero__bg">
        <div className="hero__grid"></div>
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">♟ Premier Chess Academy</div>
          <h1 className="hero__title">
            Unleash the <span className="hero__title-accent">Grandmaster</span> in You
          </h1>
          <p className="hero__subtitle">
            Sharpen your strategic prowess with SixtyFour Squares Shatranj's elite coaching
            for beginners and experts alike. Dive deep into advanced strategies, perfect your
            moves, and connect with a vibrant community of chess enthusiasts.
          </p>
          <div className="hero__actions">
            <a href="#courses" className="btn btn-primary">
              Register Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Students Trained</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">15+</span>
              <span className="hero__stat-label">Expert Coaches</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">10+</span>
              <span className="hero__stat-label">Years Experience</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__chess-board">
            {/* Decorative chess board pattern */}
            {Array.from({ length: 64 }).map((_, i) => {
              const row = Math.floor(i / 8);
              const col = i % 8;
              const isDark = (row + col) % 2 === 1;
              return (
                <div
                  key={i}
                  className={`hero__cell ${isDark ? 'hero__cell--dark' : 'hero__cell--light'}`}
                  style={{ animationDelay: `${(row + col) * 0.05}s` }}
                />
              );
            })}
            {/* Floating chess piece emoji overlays */}
            <div className="hero__piece hero__piece--king">♚</div>
            <div className="hero__piece hero__piece--queen">♛</div>
            <div className="hero__piece hero__piece--knight">♞</div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
