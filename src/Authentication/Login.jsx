import React, { useState } from 'react'
import  {Link} from "react-router-dom"

const Login = () => {

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  
const handleSubmit= (e)=>{
e.preventDefault()
  console.log("Email: ", email);
    console.log("Password: ", password);
    alert("Login Sucessfull")
}

  return (
   <>

      <br />
     <div className="container">
            <h2 className='mt-1  text-start'>Login here</h2>

      <div className="row">
        <div className="col-md-6 mt-3">

          <form onSubmit={handleSubmit} >
  <div className="mb-3">
    <label for="exampleInputEmail1" className="form-label  d-block text-start ">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" onChange={(e)=>setEmail(e.target.value)} required />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label for="exampleInputPassword1" className="form-label  d-block text-start">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" onChange={(e)=>setPassword(e.target.value)} required />
  </div>
  <div className="mb-3">
    <input type="checkbox" id="exampleCheck1" /> check me out
  
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
  <p className='mt-3' > 
    <Link to="/register" > Register here</Link>
  </p>
</form> <br />
           </div>
           <div className="col-12 col-md-6 border-dark  border-start">
            <h2 className='text-primary bs-primary-rgb'>See everyday moments from your close friends.</h2>
            <br />
            <img height={300} src="https://static.cdninstagram.com/rsrc.php/yR/r/92ZsVHNkyvf.webp" alt="" />
           </div>
      </div>
     </div>
   </>
  )
}

export default Login


