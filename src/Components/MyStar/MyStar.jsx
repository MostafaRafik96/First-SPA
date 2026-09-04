import React from 'react'
import css from "./star.module.css"

export default function MyStar({bgColor,bgPrimaryEmphasis,textColor,textWhite } ) {
  return (
    // position-relative goes on the parent wrapper
    <>
<div className='d-flex justify-content-center align-items-center '>

      
      <div className={`  ${css.line} ${bgColor} ${bgPrimaryEmphasis} me-2     `}></div>
      <i className={`  fa-solid fa-star ${textColor} ${textWhite  }   `}></i>
      <div className={` ${css.line} ${bgColor}  ${bgPrimaryEmphasis}  ms-2`}  ></div>

</div>
</>
  )
}








