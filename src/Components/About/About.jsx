import React from 'react'
import MyStar from '../MyStar/MyStar'

export default function About() {
  return (
    // Added flexbox centering classes to the vh-100 container
    <div className="body-bg vh-100 d-flex align-items-center justify-content-center">
      <div className="container">
        <h2 className='text-white fs-1 fw-bold text-center text-uppercase'>
          about component
        </h2>
       <MyStar textWhite={"text-white"} bgColor={"bg-white"}/>

       <div  className="pt-5  d-flex justify-content-center align-items-center gap-1">
        <p className='text-white '>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
    <p className='text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>

       </div>
      </div>
    </div>
  )
}