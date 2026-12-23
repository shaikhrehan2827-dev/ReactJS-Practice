import React, { useState } from "react";
import {Link } from "react-router-dom"

const Register = () => {

const [name,setName] = useState('')
const [lastname,setLastName] =  useState('')
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [confirmpassword,setConfirmPassword] = useState('')
const [address,setAddress] = useState('')
const [state,setState] = useState('')
const [zip,setZip] = useState('')

const handleSubmit = (e)=>{
  e.preventDefault()
  console.log("Name: ", name);
  console.log("Last Name: ", lastname);
  console.log("Password: ", password);
  console.log("Password: ", confirmpassword);
  console.log("Address: ", address);
  console.log("State: ", state);
  console.log("Zip: ", zip);
  alert("Register Sucessfull")
}


  
  return (
    <div>
           <img
    src="https://wallpapercave.com/wp/wp14809524.webp"
    className="w-100"
    style={{
      width:'100vw',
      height: "200px",
      objectFit: "cover",
      display: "block"
    }}
    alt="Banner"
  />
      <div className="container p-0 ">
     
        <form
          onSubmit={handleSubmit}  >

          <div className="row  mt-5 align-items-stretch">
            <div className=" col-md-6 mt-2">
              <h2 className="mb-5 text-start">Register Form</h2>
              <input
                type="text"
                class="form-control"
                placeholder="First name"
                aria-label="First name" required
              />
              <br />
              <input
                type="text"
                className="form-control"
                placeholder="Last name"
                aria-label="Last name" required
              />
                 <label for="inputPassword4" className="form-label d-block text-start">
                Email
              </label>
              <input type="email" class="form-control" id="inputEmail4" required></input>
              <label for="inputPassword4" className="form-label d-block text-start">
                Password
              </label>
              <input
                type="password"
                class="form-control"
                id="inputPassword4" required
              ></input>
              <label for="inputPassword4" className="form-label d-block text-start">
                Confirm Password
              </label>
              <input
                type="password"
                class="form-control"
                id="inputPassword4" required
              ></input>
              <label for="inputAddress" className="form-label d-block text-start">
                Address
              </label>
              <input
                type="text"
                className="form-control"
                id="inputAddress"
                placeholder="1234 Main St" required
              ></input>
              <label for="inputCity" className="form-label d-block text-start">
                City
              </label>
              <input type="text" className="form-control" id="inputCity" required></input>
              <label for="inputState" className="form-label d-block text-start">
                State
              </label>
              <select required id="inputState" class="form-select" >
                <option value="" disabled>Choose...</option>
                <option>Maharashtra</option>
                <option>Delhi</option>
                <option>Gujarat</option>
                <option>Rajasthan</option> 
              </select>{" "}
              <br />
              <label for="inputZip" className="form-label d-block text-start">
                Zip
              </label>
              <input type="text" class="form-control" id="inputZip" required></input>  
             <div className="d-block text-start d-flex">
              <input className="form-check-input d-block text-start" type="checkbox" id="gridCheck" required /><label htmlFor="">Check me out</label>
             </div>
              <br /> <br />
                <button type="submit" className="btn btn-primary ">
                Register{" "}
              </button>
              <p className="mt-3" >
                Already have an account? <Link to="/login">Login here</Link>
              </p>
          
            </div>
             <div className="col-md-6  position-relative "> 
              <img  src="https://www.facebook.com/images/login/QrCodeLoginPizza.jpg"
    alt=""
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }}
  />

  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN28mFeLQwUlZrA39aeq4GPWnDgTEWHajye6hKyCongw&s=10"
    alt=""
    height={100}
    style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -100%)"
    }}
  />
            </div>
          </div>
        
        </form>
      </div>
    </div>
  );
};

export default Register;

// import React from 'react'

// const Register = () => {
//   return (
//    <>
//    <form>
//    <div class="row">
//     <div class="col-md-6">
//  <div class="mb-3">
//   <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
// </div>
// <div class="mb-3">
//   <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
// </div>

// <div class="mb-3">
 
//   <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
// </div>
//     </div>

// <div class="col-md-6">
//     <img src="data:image/jpeg;base64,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" alt="hello" height={200} width={500}/>
//    </div>
//    </div>
//   </form>
//    </>
//   )
// }

// export default Register
