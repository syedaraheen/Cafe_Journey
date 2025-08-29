import React, { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import AirlineYears from './components/AirlineYears';
import Discovery from './components/Discovery';
import FirstBite from './components/FirstBite';
import BringingHome from './components/BringingHome';
import BrandToday from './components/BrandToday';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <HeroSection scrollY={scrollY} />
      <AirlineYears scrollY={scrollY} />
      <Discovery scrollY={scrollY} />
      <FirstBite scrollY={scrollY} />
      <BringingHome scrollY={scrollY} />
      <BrandToday scrollY={scrollY} />
    </div>
  );
}

export default App; 