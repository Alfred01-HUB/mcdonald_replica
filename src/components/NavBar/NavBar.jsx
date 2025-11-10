// import React from 'react'
// function NavBar() {
//   return (
//     <div className='NavBar'>
//       Nav Bar
//     </div>
//   )
// }

// export default NavBar

import React from "react";
import "./NavBar.css";

export default function PlainNavBar() {
  return (
    <header>
      <nav>
        {/* <div className="logo">
              
              <img src="/src/assets/arches-logo_108x108.jpg" alt="logo" />
              <ul>
                <li>language </li>
                <li>sign up for email</li>
                <li> career</li>
                <li>Find your resturant</li>
              </ul>
            </div> */}
        <div className="logo">
          <img src="/src/assets/arches-logo_108x108.jpg" alt="logo-up" />

          <div>
            <div className="up">
              <div className="left">
                <li>
                  <a href="#">Language</a>
                </li>
                <li>
                  <a href="#">Sign Up for Email</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
              </div>
              <div className="right">
                <li>
                  search
                </li>
                <li>
                  <a href="#">Find your resturant</a>
                </li>
                <button>Order Now</button>
              </div>
            </div>
            <div className="down">
              <li>
                <a href="#">Our Menu</a>
              </li>
              <li>
                <a href="#">Download App</a>
              </li>
              <li>
                <a href="#">MyMcDonald's Reward</a>
              </li>
              <li>
                <a href="#">McValue™ & Deals</a>
              </li>
              <li>
                <a href="#">McDelivery®</a>
              </li>
              <li>
                <a href="#">About Our Food</a>
              </li>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
