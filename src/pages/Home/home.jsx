import React, { useRef } from 'react'
import Header from "../../components/header/Header";
import Banner from "../../components/banner/Banner";
import Brands from "../../components/brands/Brands";
import Deals from "../../components/deals/Deals";
import "./home.css"
const Home=()=>{
  const refA=useRef(null);

  const Scrollto=()=>{
    refA.current.scrollIntoView({behavior:"smooth"});
  }
  return (
    <div className='body'>
      <div className='header-container'>
        <Header Scrollto={Scrollto}></Header>
      </div>
      <div className='banner-container'>
        <Banner></Banner>
      </div>
      <div className='brand-container'>
        <Brands/>
      </div>
      <div className='deals-container' ref={refA}>
        <Deals ></Deals>
      </div>
    </div>
  )
}

export default Home;