
import React from 'react'

const Navbar = () => {
  return (
    <>
<div className="container-fluid">

    <div className="row mt-2 bg-dark p-3 ">

      <div className="col-4  mt-3 d-flex">

      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
      <button class="btn btn-outline-success" type="submit">Search</button>
      </div>
<div className="col-4 mt-3 ">
<button type="button" class="btn btn-primary ms-1  ">Home</button>
<button type="button" class="btn btn-primary ms-1 ">About</button>
<button type="button" class="btn btn-primary ms-1">Services</button>
<button type="button" class="btn btn-primary ms-1">Contact</button>
</div>
<div className="col-4">
  <button type="button" class="btn btn-primary ms-1 mt-3">Login</button>

</div>


    </div>
</div>
    </>
  )
}

export default Navbar
