import React from 'react'
import pic from "../../assets/avataaars.svg"
import MyStar from '../MyStar/MyStar'

export default function Home() {
  return (
    <>
    <title>Home</title>
<div className='body-bg text-center  vh-100'>

<div className="text-center home d-flex justify-content-center align-items-center text-white">

 <img className='rounded-circle w-25 mb-3 ' src={pic} alt='my picture'/>
     

</div>

   <h2 className='fw-semibold fs-1 text-white text-uppercase'>start Framework</h2>
<MyStar bgColor={"bg-white"} textColor={"text-white"} />

<div>
  <p className='text-white m-2 '>
    Graphic Artist - Web Designer - Illustrator
  </p>
</div>
</div>
    
    
    </>
  )
}
