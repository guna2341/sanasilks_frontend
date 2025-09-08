import React from 'react'
import "./deals.css"
import { Button } from '../button/Button'
export default function Deals() {
  const countdown=[
    {id:1 , count:"00", unit: "Days"},
    {id:2 , count:"00", unit: "Hr"},
    {id:3 , count:"00", unit: "Mins"},
    {id:4 , count:"00", unit: "Sec"},
  ]
  return (
    <div className='deals'>
      <div className='deals-content'>
        <div className='top'>
          <div className='deals-description'>
            <p style={{fontSize:"46px",fontWeight:"400"}}>Deals Of The Month</p>
            <p style={{fontSize:"16px",maxWidth:"500px",maxHeight:"800px",color:"#8A8A8A"}}>Exclusive deals are available this 
              month on a stunning collection of ladies' dresses. Don't miss out—shop now and enjoy unbeatable 
              discounts before the offer ends!</p>
          </div>
          <Button text="Buy Now"/>
        </div>
        <div className='bottom'>
          <p style={{fontSize:"28px",color:"#484848"}}>Hurry, Before Its Too Late!  </p>
          <div className='unitbox-container'>
            {
             countdown.map((item)=>(
              <div className='unit-box' key={item.id}>
                <div className='unit'>
                {item.count}
                 </div>
                 <div className='unit-text'>
                {item.unit}
                </div>
              </div>
             ))
            }
          </div>
        </div>
        
      </div>
    </div>
  )
}
