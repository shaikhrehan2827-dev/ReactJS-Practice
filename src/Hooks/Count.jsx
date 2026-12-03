import React from 'react'

const Count = () => {
    const [count, setCount] = useState("1")
  return (
    <div>
        <h2> Count : {count}</h2>
      <button onClick={()=>setCount(count + 1)} > Increment</button>
      <button onClick={()=>setCount(count - 1)}> Decrement</button>
    </div>
  )
}

export default Count
