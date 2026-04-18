import './Courses.css';

interface CoursesProps {
  onEnroll: (courseName: string, price: number) => void;
}

const courses = [
  {
    name: 'Beginner Chess Course',
    price: 2600,
    sessions: '12 Sessions / 1h each',
    level: 'Beginner',
    features: [
      'Introduction to chess pieces & rules',
      'Basic opening principles',
      'Simple tactical patterns',
      'End-game fundamentals',
      'Practice games with feedback',
      'Certificate of completion',
    ],
    popular: false,
  },
  {
    name: 'Intermediate Chess Course',
    price: 3100,
    sessions: '12 Sessions / 1.5h each',
    level: 'Intermediate',
    features: [
      'Advanced opening repertoire',
      'Positional strategy & planning',
      'Complex tactical combinations',
      'Middle-game mastery',
      'Tournament preparation',
      'Personal game analysis',
    ],
    popular: true,
  },
  {
    name: 'Expert Chess Course',
    price: 4200,
    sessions: '12 Sessions / 3h each',
    level: 'Expert',
    features: [
      'Grandmaster-level strategies',
      'Deep endgame theory',
      'Advanced calculation training',
      'Psychological preparation',
      'Competitive match simulation',
      '1-on-1 coaching sessions',
    ],
    popular: false,
  },
];

const Courses = ({ onEnroll }: CoursesProps) => {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <div className="courses__header reveal">
          <span className="section-label">Our Courses</span>
          <h2 className="section-title">Customized Courses for Every Level</h2>
          <p className="section-subtitle">
            Explore our comprehensive courses designed by grandmasters, tailored for
            beginners to experts.
          </p>
        </div>

        <div className="courses__grid reveal">
          {courses.map((course, index) => (
            <div
              className={`courses__card glass-card ${course.popular ? 'courses__card--popular' : ''}`}
              key={index}
            >
              {course.popular && (
                <div className="courses__badge">Most Popular</div>
              )}
              <div className="courses__card-header">
                <span className="courses__level">{course.level}</span>
                <div className="courses__price">
                  <span className="courses__currency">₹</span>
                  <span className="courses__amount">{course.price.toLocaleString()}</span>
                </div>
                <h3 className="courses__name">{course.name}</h3>
                <p className="courses__sessions">{course.sessions}</p>
              </div>

              <div className="courses__divider"></div>

              <ul className="courses__features">
                {course.features.map((feature, fi) => (
                  <li key={fi} className="courses__feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`btn ${course.popular ? 'btn-primary' : 'btn-secondary'} courses__btn`}
                onClick={() => onEnroll(course.name, course.price)}
                id={`enroll-${course.level.toLowerCase()}`}
              >
                Enroll Now — Pay via UPI
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
