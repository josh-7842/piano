import React from 'react'
const Services = () => {
  return (
    <div className='bg-light pt-4 pb-4 min-vh-60'>
    <h1 className='text-center bg-light'>SERVICES</h1>

    <div className='row r1 bg-light justify-content-center ps-4 pe-4 m-4 ms-4'>
      <div className='col-3 card p-0 m-3'>
          <img src="/images/rimg2.webp" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Musical Keyboeard Lessons</h5>
            <p className="card-text">
                Learn to play the piano and keyboard with our expert instructors.
            </p>
          </div>
      </div>
      <div className='col-3 card p-0 m-3'>
          <img src="/images/rimg1.jpeg" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Customized Lesson Plans</h5>
            <p className="card-text">
                Personalized instruction tailored to your needs.
            </p>
          </div>
      </div>
      <div className='col-3 card p-0 m-3'>
          <img src="/images/rimg3.jpg" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Grand Piano Lessons</h5>
            <p className="card-text">
                Taught by experienced teachers.
            </p>
          </div>
      </div>
    </div>
    </div>
  )
}

export default Services