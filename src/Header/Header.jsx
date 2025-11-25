import React from 'react';
import './header.css'
import Whatsapp from '../assets/whatsapp.svg'
import Nigeria from '../assets/nigeria.svg';

const Header = () => {
  return (
    <div className='header'>
      <div className="header-left">
        <p>Cost Calculator</p>
        <p>Discover Stories</p>
        <p>Track Orders</p>
      </div>
      <div className="header-right">
        <div className="header-right__text">
            <h6>Need help? Call:</h6>
            <div className="extend">
                <span>+2348143743903</span>
                <p>or</p>
                <span>+2348033592253</span>
            </div>
        </div>
        <a href="http://whatsapp.com/+2348143743903"><img src={Whatsapp} alt="" /></a>
        <div className='nationality'>
            <img src={Nigeria} alt="" />
            <span>Nigeria</span>
        </div>
      </div>
    </div>
  );
}

export default Header;
