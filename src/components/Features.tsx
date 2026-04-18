import './Features.css';

const features = [
  {
    icon: '♚',
    title: 'Designed by Grandmasters',
    description:
      'Step into the world of chess mastery guided by the wisdom of grandmasters, where every move is a lesson and every strategy a triumph.',
  },
  {
    icon: '🏅',
    title: 'Top Coaches',
    description:
      'Learn from the best coaches with laurels to their name, transforming your learning experience into a winning journey of skill and strategy.',
  },
  {
    icon: '🤝',
    title: 'Thriving Community',
    description:
      'Rise to new challenges every day with an elite group of peers who inspire, encourage, and bring out the best in you.',
  },
];

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features__grid reveal">
          {features.map((feature, index) => (
            <div
              className="features__card glass-card"
              key={index}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="features__icon">{feature.icon}</div>
              <h3 className="features__title">{feature.title}</h3>
              <p className="features__description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
