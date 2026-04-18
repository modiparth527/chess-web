import { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent',
    text: 'My daughter has been learning chess at the academy for 8 months. One of the best chess academies in the city. Personal attention, competitive environment, and wonderful coaches!',
    rating: 5,
  },
  {
    name: 'Arjun Patel',
    role: 'Student, Age 14',
    text: 'The instructors are highly experienced and knowledgeable, with a deep understanding of the game\'s intricacies. I went from beginner to winning my first district tournament in just 6 months!',
    rating: 5,
  },
  {
    name: 'Meera Desai',
    role: 'Parent',
    text: 'Very nice classes. The tutor has managed to make it very informative and interesting for the kids. Interactive sessions where kids enjoy and learn chess smoothly.',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Adult Learner',
    text: 'Great learning experience! Chess is truly a good exercise for mental health. It helps to gain IQ and EQ. Highly recommend learning and playing chess here.',
    rating: 5,
  },
  {
    name: 'Sneha Joshi',
    role: 'Parent',
    text: 'I would highly recommend this academy to parents looking for thorough chess learning for their kids. The teaching methodology is excellent and results show!',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Student, Age 17',
    text: 'Best chess academy! The coach teaches very smartly and effectively. I have personally seen 100% results in my tournament performance since joining.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  const goNext = () => setActiveIndex((prev) => Math.min(prev + 1, maxIndex));
  const goPrev = () => setActiveIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header reveal">
          <div>
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Our Students Say</h2>
          </div>
          <div className="testimonials__nav">
            <button
              className="testimonials__arrow"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous testimonials"
              id="testimonials-prev"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <button
              className="testimonials__arrow"
              onClick={goNext}
              disabled={activeIndex >= maxIndex}
              aria-label="Next testimonials"
              id="testimonials-next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonials__track-wrapper reveal">
          <div
            className="testimonials__track"
            style={{ transform: `translateX(-${activeIndex * (100 / visibleCount)}%)` }}
          >
            {testimonials.map((t, index) => (
              <div className="testimonials__card glass-card" key={index}>
                <div className="testimonials__stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="testimonials__star">★</span>
                  ))}
                </div>
                <p className="testimonials__text">"{t.text}"</p>
                <div className="testimonials__author">
                  <div className="testimonials__avatar">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="testimonials__name">{t.name}</h4>
                    <span className="testimonials__role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
