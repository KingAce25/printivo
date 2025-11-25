import React from 'react';
import './amazing.css';
import Tech from '../assets/techcrunch.svg';
import Amazingcard from '../cardcomponent/amazingcard';
import Forbes from '../assets/forbes.svg';
import Tech2 from '../assets/techpoint.png';
import Tech3 from '../assets/tecabal.svg';
import CNN from '../assets/cnn.svg';

const Amazing = () => {
  return (
    <div className='amazing'>
      <h3>Our amazing work got noticed by:</h3>
      <div className="noticed-company">
        <Amazingcard
        img={Tech}
        title="Read the article here"
        />
        <Amazingcard
        img={Forbes}
        title="Read the article here"
        />
        <Amazingcard
        img={Tech2}
        title="Read the article here"
        />
        <Amazingcard
        img={Tech3}
        title="Read the article here"
        />
        <Amazingcard
        img={CNN}
        title="Read the article here"
        />
      </div>
    </div>
  );
}

export default Amazing;
