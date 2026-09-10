import React from 'react'
import MyStar from '../MyStar/MyStar'
import img1 from "../../assets/poert1.png"
import img2 from "../../assets/port2.png"
import img3 from "../../assets/port3.png"
import cssf from "./Portfolio.module.css"

export default function Portfolio() {
  return (
    <>
    <title> Portfolio</title>
    <div className='text-center py-5 bg-white'>
     
     <h2 className='text-black  fs-1 fw-bold'>portfolio component</h2>
     <MyStar bgPrimaryEmphasis={"bg-dark"} />

<div className="container my-5">
    <div className="row g-5">

      <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img1} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>

     <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img2} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>


      <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img3} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>



  <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img1} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>

     <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img2} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>


      <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img3} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>


  <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img1} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>

     <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img2} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>


      <div className="col-md-4">
        <div className="inner rounded-3 overflow-hidden position-relative">
        <img src={img3} className='w-100 rounded-3 ' alt='Working Projects'  />
        <div className= {` ${cssf.layer} position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center   `}></div>
        </div>
      </div>
    </div>

</div>
    </div>
    </>
  )
}
