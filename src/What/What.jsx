import React from 'react';
import './what.css'
import Whatcard from '../cardcomponent/whatcard';
import Twitter from '../assets/twitter.svg'

const What = () => {
  return (
    <div className='what'>
      <h3>What Customers Say About Us 🙌🏼</h3>
      <div className="what-cards">
        <Whatcard 
        img={Twitter}
        title="Amina Ebele" 
        link1="@DeliciousAmina"
        description="I am now the unofficial @Printivo ambassador. What these guys just pulled to ensure I got my menu cards today is stunning!"
        />

        <Whatcard 
        img={Twitter}
        title="Oluwatosin" 
        link1="@tosingirlfx"
        description="@Printivo delivered my mugs in 24hrs. Thank you so much! It's nice doing business with you. More to come"
        />

        <Whatcard 
        img={Twitter}
        title="Oluwatosin" 
        link1="@olgablark"
        description="These guys @Printivo are really awesome and affordable. Excellent customer service and delivery too. Thank you."
        />
      </div>
    </div>
  );
}

export default What;
