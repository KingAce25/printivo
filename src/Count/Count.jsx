import React from 'react';
import './count.css'
import Countcard from '../cardcomponent/countcard';
import Clock from '../assets/clock.svg'
import Sheild from '../assets/sheild.svg'
import Wallet from '../assets/wallet.svg'

const Count = () => {
  return (
    <div className='count'>
      <h3>You can count on us for:</h3>
      <div className="count-cards">
        <Countcard 
        img={Clock}
        title="Fast turn around within days"
        description="Your order gets to you within 3-7 working days via DHL or our very own Printivo Direct."
        />
        <Countcard 
        img={Sheild}
        title="Fast turn around within days"
        description="Your order gets to you within 3-7 working days via DHL or our very own Printivo Direct."
        />
        <Countcard 
        img={Wallet}
        title="Fast turn around within days"
        description="Your order gets to you within 3-7 working days via DHL or our very own Printivo Direct."
        />
      </div>
    </div>
  );
}

export default Count;
