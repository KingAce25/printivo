import React from 'react';
import './popular.css'
import Card from '../cardcomponent//cardcomponent.jsx'
import One from '../assets/1.png'
import Two from '../assets/2.png'
import Three from '../assets/3.png'
import Four from '../assets/4.png'
import Five from '../assets/5.jpg'
import Six from '../assets/6.png'
import Seven from '../assets/7.png'
import Eight from '../assets/8.png'
import Nine from '../assets/9.png'
import Ten from '../assets/14.png'
import Eleven from '../assets/10.png'
import Twelve from '../assets/11.jpeg'
import Thirteen from '../assets/12.png'
import Fourteen from "../assets/13.png"
import Logos from "../assets/Group_61_h8vxko.png"



const Popular = () => {
  return (
    <div className='popular'>
      <div className="popular-header">
        <h3>Popular Products</h3>
        <span>See All Products</span>
      </div>
      <div className="popular-cards">
        <div className="popular-card">
            <Card
                img={One}
                title="Two-sided Business Cards"
                tag="STARTING AT"
                description="₦15,100 per 100"
                buttonText="Browse Two-sided Bu.......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />
              
              <Card
                img={Two}
                title="A5 flyers (Single Sided)"
                tag="STARTING AT"
                description="₦25,800 per 100"
                buttonText="Browse A5 flyers.......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Three}
                title="Round Stickers (3.5` Diameter)"
                tag="STARTING AT"
                description="₦17,000 per 100"
                buttonText="Browse Round Sticke.......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Four}
                title="Simple Mugs"
                tag="STARTING AT"
                description="₦4,800 per 1"
                buttonText="Browse Simple Mugs >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Five}
                title="Postcards (A6)"
                tag="STARTING AT"
                description="₦22,300 per 50"
                buttonText="Browse Postcards (A......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Six}
                title="Roll Up Banners (Big Base)"
                tag="STARTING AT"
                description="₦65,500 per 1"
                buttonText="Browse Roll Up Bann......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Seven}
                title="A2 Posters"
                tag="STARTING AT"
                description="₦71,100 per 100"
                buttonText="Browse A2 Posters  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Eight}
                title="Trifold Brochures"
                tag="STARTING AT"
                description="₦47,500 per 1"
                buttonText="Browse Trifold Broc......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Nine}
                title="Landscape ID Cards"
                tag="STARTING AT"
                description="₦4,500 per 1"
                buttonText="Browse Landscape ID......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Ten}
                title="Off White T-shirts"
                tag="STARTING AT"
                description="₦6,000 per 1"
                buttonText="Off White T-......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Eleven}
                title="Off White T-shirts"
                tag="STARTING AT"
                description="₦15,280 per 100"
                buttonText="Browse Off White T-......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />

                <Card
                img={Twelve}
                title="Off White T-shirts"
                tag="STARTING AT"
                description="₦15,280 per 100"
                buttonText="Browse Off White T-......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />
        </div>
      </div>

      <div className="popular-center">
        <div className="popular-center__text">
          <h3>Popular Categories</h3>
          <span>See All Categories</span>
        </div>
  
        <div className="popular-center__cards">
              <Card
                img={Thirteen}
                title="Greeting Cards"
                tag="STARTING AT"
                description="₦29,800 per 50"
                buttonText="Browse Greeting Car......  >"
                onButtonClick={() => console.log("Button clicked!")}
                />
                <Card
                img={Fourteen}
                title="Stickers"
                tag="STARTING AT"
                description="₦5,400 per 75"
                buttonText="Browse Stickers  >"
                onButtonClick={() => console.log("Button clicked!")}
                />
        </div>
      </div>

      <div className="popular-footer">
        <div className="popular-footer__text">
          <h3>Nigeria's No. 1 online print shop 👑</h3>
          <p>Our print services and solutions are trusted by these brands and over 15,000 other businesses in Nigeria.</p>
        </div>
        <div className="popular-footer__image">
          <img src={Logos} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Popular;
