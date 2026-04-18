import './WhyChooseUs.css';

const reasons = [
  { number: '01', title: 'Expert Coaches', desc: 'Learn from FIDE-rated coaches and titled players with decades of teaching experience.' },
  { number: '02', title: 'Introduction to Chess', desc: 'Structured curriculum that takes you from knowing nothing to playing confidently.' },
  { number: '03', title: 'Basics of Strategy', desc: 'Master opening principles, middle-game tactics, and endgame techniques.' },
  { number: '04', title: 'Competitive Practice', desc: 'Regular in-house tournaments, rated games, and national championship preparation.' },
];

const WhyChooseUs = () => {
  return (
    <section className="why" id="why-us">
      <div className="container">
        <div className="why__inner">
          <div className="why__content reveal">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">
              We've Been Nurturing Champions for Over a Decade
            </h2>
            <p className="section-subtitle">
              We cultivate skills that transcend the board and empower players to
              achieve their fullest potential.
            </p>

            <blockquote className="why__quote">
              <p>
                "Chess is the gymnasium of the mind. Every game is a new puzzle,
                every move a new lesson."
              </p>
              <cite>— Viswanathan Anand</cite>
            </blockquote>
          </div>

          <div className="why__reasons reveal">
            {reasons.map((reason, index) => (
              <div className="why__reason" key={index}>
                <span className="why__reason-number">{reason.number}</span>
                <div>
                  <h4 className="why__reason-title">{reason.title}</h4>
                  <p className="why__reason-desc">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
