import React, { useState } from 'react'

const Formhooks = () => {
  const [name, setName] = useState("");
  const[email,setEmail] = useState("");
  const[contact, setContact] = useState('');
  const[password, setPassword] = useState('');


  const handleSubmit=(e)=>{ 
e.preventDefault()
console.log('Name', name);
console.log("Email", email);
console.log("Contact", contact);
console.log("Password", password);
  }
  return (
<>  
<form onSubmit={handleSubmit}>
  <input type="name" id='name' value={name} placeholder='Enter name' onChange={(e)=>setName(e.target.value)} />
  <input type="email" id='email' value={email} placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)} />
  <input type="contact" id='contact' value={contact} placeholder='Enter contact' onChange={(e)=>setContact(e.target.value)} />
  <input type="password" id='password' value={password} placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)} />
  <button type='submit' >Submit</button>
</form>
    </>
  )
}

export default Formhooks
