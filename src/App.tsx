import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Footer from './components/Footer';
import UPIModal from './components/UPIModal';
import './App.css';

function App() {
  const [isUPIModalOpen, setIsUPIModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<{
    name: string;
    price: number;
  } | null>(null);

  const openUPIModal = (courseName: string, price: number) => {
    setSelectedCourse({ name: courseName, price });
    setIsUPIModalOpen(true);
  };

  const closeUPIModal = () => {
    setIsUPIModalOpen(false);
    setSelectedCourse(null);
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Courses onEnroll={openUPIModal} />
        <WhyChooseUs />
        <Testimonials />
        <Blog />
        <CTA />
      </main>
      <Footer />
      {isUPIModalOpen && selectedCourse && (
        <UPIModal
          courseName={selectedCourse.name}
          amount={selectedCourse.price}
          onClose={closeUPIModal}
        />
      )}
    </div>
  );
}

export default App;
