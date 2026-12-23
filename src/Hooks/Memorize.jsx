import React, { useState, useMemo } from 'react'

const Memorize = () => {

const [number,setNumber] = useState(3)
const[count,setCount] = useState(0)

const square = useMemo (()=>{
    console.log("Caculating square of given value");
    return number * number
},[number])


const add = useMemo (()=>{
    console.log("Caculating square of given value");
    return count * count
},[count])




  return (
    <div>
    <h3>{number}</h3>
<h3>Square: {square}</h3>
<h3>Number: {count}</h3>
<h3> Add: {add}</h3>
<button onClick={()=>setNumber(number + 1)} >Increment</button>
<button onClick={()=>setCount(count -1 )}  >Decrement</button>

    </div>
  )
}

export default Memorize
