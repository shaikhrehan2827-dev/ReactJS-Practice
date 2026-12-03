import React from 'react'

const Login = () => {
  return (
    <div>

      <h2 className='mt-1'>Login here</h2>
      <br />
     <div className="container mt-4 ">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 mt-3">
          <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1" />
  </div>
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1" />
    <label class="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form> <br />
           </div>
           <div className="col-12 col-md-6 border-dark  border-start">
            <h2 className='text-primary bs-primary-rgb'>See everyday moments from your close friends.</h2>
            <br />
            <img height={300} src="https://static.cdninstagram.com/rsrc.php/yR/r/92ZsVHNkyvf.webp" alt="" />
           </div>
      </div>
     </div>
    </div>
  )
}

export default Login
