import React, { useState } from 'react';
import './menu.css';
const Menu = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <div id='menu'>
            <div className={`menu-btn ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>

                <div className="menu-btn__burger">
                    {
                        menuOpen ? <p onClick={() => setMenuOpen(true)}>Close </p> : <button onClick={() => setMenuOpen(false)}>Menu</button>
                    }

                </div>
            </div>


            {
                menuOpen && (
                    <div id="dropdown-menu">
                        <p><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z"></path></svg></p>
                        <ul>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>All Products</a></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Bags</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Banners & Large Format</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Brochures</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Business Cards</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Calenders</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Campaign Materials</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Caps & Hats</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>ClothesTag</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Clothing & Apparel</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Comic Republic</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Corporate Gifts</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Envelopes</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Flyers & Handbills</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Frames & Wall Arts</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Greeting Cards</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>ID Cards</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Labels</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Letterhead</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Mugs</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Notepads and Jotters</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Posters</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Presentation Folders</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Promotional Items</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Stickers</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Umbrella</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Wedding Stationaery</a><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth={2} d="m7 2l10 10L7 22"></path></svg></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Become a reseller</a></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Cost Calculator</a></li>
                            <li><a href="/" onClick={() => setMenuOpen(false)}>Marketplace</a></li>
                        </ul>
                    </div>
                )
            }

        </div >
    );
};

export default Menu;

