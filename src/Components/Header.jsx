

import React from 'react'

const Navbar = () => {
  return (
    <>
<div className="container-fluid bg-light">
        <div className="row mt-2">
        <div className="col-3">
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS-4nD6ru0uEzQ_rT9NUpPhRQy5SSymGC-hPVxV4ixQA&s=10" alt="" height={25} />
        </div>
<div className="col-9 text-end">
  <h4>Welcome to our Website
</h4>
</div>

      </div>
      <div className="row text-start  ">
        <div className="col-12 ">
          <h2 className='ms-5'>Build with Us</h2>
        </div>
      </div>
      <div className="row text-start ">
        <div className="col-12 ms-5"><p>Learn, explore and grow with us.</p></div>
      </div>
<div className="row">
  <div className="col-12 text-start ">
<button type="button" class="btn btn-primary  ms-5">Get Started</button> 
 </div>


</div>

</div>

    </>
  )
}

export default Navbar
