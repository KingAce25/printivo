import React from 'react';
import './social.css'
import Facebook from '../assets/facebook.svg'
import Twitter from '../assets/twitter2.svg'
import Linkedin from '../assets/linkedin.svg'
import Instagram from '../assets/instagram.svg'
import Payments from '../assets/visa.png'
import DHL from '../assets/delivery.png'

const Social = () => {
  return (
    <div className='social'>
      <div className="links">
        <h5>Printivo</h5>
        <a href="/">About Us</a>
        <a href="/">Contact</a>
        <a href="/">Track Order</a>
        <a href="/">Printivo Promise</a>
        <a href="/">Printivo Blog</a>
        <a href="/">Career</a>
      </div>

      <div className="links">
        <h5>Help and Information</h5>
        <a href="/">Paper Quality</a>
        <a href="/">Privacy Policy</a>
        <a href="/">Terms and Conditions</a>
        <a href="/">Font Licenses</a>
        <a href="/">Shipping and Delivery</a>
      </div>

      <div className="links">
        <h5>Make Money</h5>
        <a href="/">Refer a friend & earn N1,000</a>
        <a href="/">Become a Reseller</a>
        <a href="/">Sell your Designs</a>
        <a href="/">Merch Store</a>
      </div>

      <div className="links follow">
        <h5>Follow Us</h5>
        <div className="social-icon">
            <img src={Facebook} alt="" />
            <img src={Twitter} alt="" />
            <img src={Linkedin} alt="" />
            <img src={Instagram} alt="" />
        </div>
        <h5>Accepted Payments</h5>
        <img src={Payments} alt="" />

        <h5>Delivery</h5>
        <img src={DHL} alt="" />
      </div>
    </div>
  );
}

export default Social;
