import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Classes from './components/Classes/Classes';
import BMICalculator from './components/BMICalculator/BMICalculator';
import Trainers from './components/Trainers/Trainers';
import Purchase from './components/Purchase/Purchase';
import Reviews from './components/Reviews/Reviews';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Classes />
        <BMICalculator />
        <Trainers />
        <Purchase />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
