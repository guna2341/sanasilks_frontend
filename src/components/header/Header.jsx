import React from 'react'
import './header.css';
function Header({Scrollto}) 
{
  return (
          <div className='header'>
              <div className='fasco' >
                FASCO
            </div>
            <div className='page-items-container'>
              <div className='page-items'>
                <div className='items' >Home</div>
                <div className='items' ><a onClick={Scrollto}>Deals</a></div>
                <div className='items' >New Arrivals</div>
                <div className='items' >Packages</div>
                <div className='items' ><a>Sign in</a></div>
                <button >Sign Up</button>
              </div>
            </div>
          </div>
  )
}
export default Header