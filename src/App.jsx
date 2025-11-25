import React from 'react';
import './App.css';
import Header from './Header/Header.jsx';
import Footer from './Footer/Footer.jsx';
import Component from './Component.jsx';

const App = () => {
  return (
    <div>
      <Header />
      <Component />
      <Footer />
    </div>
  );
}

export default App;
