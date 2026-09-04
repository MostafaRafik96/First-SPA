import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div className="bg-navbar p-5">
        <div className="container">
          <div className="row text-center gy-4">
            
            <div className="col-md-4">
              <div className="card-item">
                <h3 className='text-white text-uppercase'>LOCATION</h3>
                <p className='text-white mb-1'>2215 John Daniel Drive</p>
                <p className='text-white mb-0'>Clark, MO 65243</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-item">
                <h3 className='text-white text-uppercase'>AROUND THE WEB</h3>
                <div className="my-3 icons d-flex gap-3 justify-content-center align-items-center">
                  <i className="fa-brands fa-facebook text-white"></i>
                  <i className="fa-brands fa-twitter text-white"></i>
                  <i className="fa-brands fa-linkedin text-white"></i>
                  <i className="fa-solid fa-globe text-white"></i>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-item">
                <h3 className='text-white text-uppercase fs-4 fw-semibold'>ABOUT FREELANCER</h3>
                <p className='text-white text-wrap mb-0'>
                  Freelance is a free to use, licensed Bootstrap theme created by Route
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      
      <div className="bg-dark text-white text-center py-3">
        <p className='mb-0'>Copyright © Your Website 2021</p>
      </div>
    </footer>
  )
}