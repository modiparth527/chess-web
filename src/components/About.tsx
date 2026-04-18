import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <div className="about__visual reveal">
          <div className="about__image-placeholder">
            <div className="about__image-decor">
              <span className="about__chess-icon">♛</span>
            </div>
            <div className="about__image-frame">
              {/* Replace with your actual image */}
              <div className="about__image-fallback">
                <span>♜</span>
                <span>♝</span>
                <span>♞</span>
              </div>
            </div>
            <div className="about__experience-badge">
              <span className="about__experience-number">10+</span>
              <span className="about__experience-text">Years of Excellence</span>
            </div>
          </div>
        </div>

        <div className="about__content reveal">
          <span className="section-label">About Us</span>
          <h2 className="section-title">
            Where Expertise Meets Experience
          </h2>
          <p className="about__text">
            At SixtyFour Squares Shatranj, we believe that every game is an opportunity to
            excel. Our academy is built on the foundation of world-class coaching,
            personalized attention, and a passion for developing chess champions.
          </p>
          <p className="about__text">
            From beginners taking their first steps on the board to advanced players
            preparing for national and international tournaments, our customized courses
            are designed to unlock every student's full potential.
          </p>

          <div className="about__highlights">
            <div className="about__highlight">
              <div className="about__highlight-icon">🎯</div>
              <div>
                <h4 className="about__highlight-title">Personalized Coaching</h4>
                <p className="about__highlight-text">Tailored lessons for every skill level</p>
              </div>
            </div>
            <div className="about__highlight">
              <div className="about__highlight-icon">🏆</div>
              <div>
                <h4 className="about__highlight-title">Tournament Ready</h4>
                <p className="about__highlight-text">Preparing champions for competitive play</p>
              </div>
            </div>
          </div>

          <div className="about__actions">
            <a href="#courses" className="btn btn-primary">Explore Courses</a>
            <a href="#contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
