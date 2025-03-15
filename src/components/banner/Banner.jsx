import React from 'react'
import "./banner.css"
import b1 from "../../assets/b1.svg"
import b2 from "../../assets/b2.svg"
import b3 from "../../assets/b3.png"
import b4 from "../../assets/b4.svg"
export default function Banner() {
  return (
    <div className='banner'>

      <div className='banner-img-container'>
          <div className='banner-img'>
            <img src={b1} alt='banner img'></img>
          </div>
      </div>

      <div className='sale-container'>

        <div className='sales-img1-container'>
            <img src={b2} alt="sales-image1" />
        </div>

        <div className='ultimate-sale'>
            <div className='font-ultimate-container'>
                <div className='font-ultimate'>ULTIMATE</div>
            </div>

            <div className='font-sale-container'>
                <div className='font-sale' style={{letterSpacing:"-8px"}}>SALE</div>
            </div>

            <div className='font-newcollections-container'>
                <div className='font-newcollections'>NEW COLLECTIONS</div>
            </div>

            <div className='shopnow-btn-container'>
                <button>SHOP NOW</button>
            </div>
        </div>

        <div className='sales-img2-container'>
            <img src={b3} alt="sales-image2" />
        </div>
        

      </div>
      <div className='banner-img-container'>
          <div className='banner-img'>
            <img src={b4} alt='banner img'></img>
          </div>
      </div>
      
    </div>
  )
}
