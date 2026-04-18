import './CTA.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta__inner reveal">
          <div className="cta__bg-pieces">
            <span className="cta__bg-piece cta__bg-piece--1">♚</span>
            <span className="cta__bg-piece cta__bg-piece--2">♛</span>
            <span className="cta__bg-piece cta__bg-piece--3">♞</span>
            <span className="cta__bg-piece cta__bg-piece--4">♜</span>
          </div>
          <h2 className="cta__title">
            Sharpen Your Chess Skills with Expert Guidance!
          </h2>
          <p className="cta__subtitle">
            Join SixtyFour Squares Shatranj today and begin your journey towards
            chess mastery. Limited seats available for upcoming batches.
          </p>
          <div className="cta__actions">
            <a href="#courses" className="btn btn-primary">
              Register Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
          <div className="cta__features">
            <div className="cta__feature">
              <span className="cta__feature-icon">🏅</span>
              <span>Expert Coaches</span>
            </div>
            <div className="cta__feature">
              <span className="cta__feature-icon">♟</span>
              <span>Introduction to Chess</span>
            </div>
            <div className="cta__feature">
              <span className="cta__feature-icon">🧠</span>
              <span>Basics of Strategy</span>
            </div>
            <div className="cta__feature">
              <span className="cta__feature-icon">🏆</span>
              <span>Competitive Practice</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
