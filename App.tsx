
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import FrameGenerator from './components/FrameGenerator';
import Vision from './components/Vision';
import Manifesto from './components/Manifesto';
import Feedback from './components/Feedback';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FrameGenerator />
        <Intro />
        <Vision />
        <Manifesto />
        <Feedback />
      </main>
      <Footer />
    </div>
  );
}

export default App;
