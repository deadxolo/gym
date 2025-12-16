import { useState } from 'react';
import Blueprint from './components/Blueprint';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Classes from './components/Classes';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FingerprintScanner from './components/FingerprintScanner';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <Blueprint onComplete={handleLoadingComplete} />;
  }

  if (showAdmin) {
    return <AdminDashboard onClose={() => setShowAdmin(false)} />;
  }

  return (
    <>
      <Navbar onAdminClick={() => setShowAdmin(true)} />
      <Hero />
      <About />
      <Classes />
      <Pricing />
      <Trainers />
      <Schedule />
      <Contact />
      <Footer />
      <ScrollToTop />
      <FingerprintScanner />
    </>
  );
}

export default App;
