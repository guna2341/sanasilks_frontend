import React from "react";
import"./brands.css"
import brand1 from "../../assets/brand1.svg";
import brand2 from "../../assets/brand2.svg";
import brand3 from "../../assets/brand3.svg";
import brand4 from "../../assets/brand4.svg";
import brand5 from "../../assets/brand5.svg";

export default function Brands() {
  const brands = [
    { id: 1, img: brand1 , name: 'brand1' },
    { id: 2, img: brand2 , name: 'brand2' },
    { id: 3, img: brand3 , name: 'brand3' },
    { id: 4, img: brand4 , name: 'brand4' },
    { id: 5, img: brand5 , name: 'brand5' },
  ];

  return (
    <div className="brands">
      {brands.map((item) => (
          <img src={item.img} alt={item.name} style={{width:"20%",height:"20%"}}/>
      ))}
    </div>
  );
}
