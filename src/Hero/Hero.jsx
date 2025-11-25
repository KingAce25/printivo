import React, { useState } from "react";
import './hero.css'
import SearchIcon from '../assets/searc.svg'
import HeroImg from '../assets/Card3_n9kqin.webp'

const Hero = () => {

  const [active, setActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setActive(false);
  };

  const handlClose =()=> {
    setActive(false)
  };

  return (
    <div className='hero'>
        <div className="hero-header">
          <div className="hero-left">
          <h1>Quality Prints</h1>
          <span>Shipped to your doorstep</span>
          <p>What would you like to print today?</p>
          <div className="hero-input">
              <input type="text" placeholder='Search for business cards, T-shiirts, Mugs, etc'/>
              <img src={SearchIcon} alt="" />
          </div>
        </div>

        <div className="hero-right">
          <img src={HeroImg} alt="" />
        </div>
      </div>


      <div className={`send-message ${active ? "active" : ""}`}>
      {!active ? (
        <button onClick={() => setActive(true)}>Send mess...</button>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-header">
            <button className="close" onClick={handlClose}> <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z"></path></svg></button>
            <span>Please fill out the form below and we will get back to you as soon as possible.</span>
          </div>
          <div className="form-body">
            <input type="text" placeholder="* Name" required/>
            <input type="email"  placeholder="* Email" required/>
            <textarea id="message" placeholder="* Message" required></textarea>
            <button><svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24"><path fill="currentColor" d="m21.061 11.077l-17.32-6.92a.994.994 0 0 0-1.17.32a1 1 0 0 0-.01 1.22l4.49 6a.525.525 0 0 1-.01.62L2.511 18.3a1.02 1.02 0 0 0 0 1.22a1 1 0 0 0 .8.4a1 1 0 0 0 .38-.07l17.36-6.9a1.006 1.006 0 0 0 .01-1.87Zm-17.69-5.99l16.06 6.42H8.061a1.3 1.3 0 0 0-.21-.41Zm-.06 13.82l4.53-5.98a1.2 1.2 0 0 0 .22-.42h11.38Z"></path></svg>Submit</button>
          </div>
            
        </form>
      )}
    </div>
    </div>
  );
}

export default Hero;
