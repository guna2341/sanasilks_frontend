import React from 'react'
import "./Button.css"
export const Button = ({text,className,onclick}) => {
  return (
    <button  className={`custom-button ${className}`}  onClick={onclick}>{text}</button>
  )
}
