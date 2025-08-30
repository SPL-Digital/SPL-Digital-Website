import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-inter text-gray-900 bg-white">
      <Navigation />
      <Hero />
      <Services />
      <About />
      <ContactForm />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;