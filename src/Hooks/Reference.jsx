import React, {useRef} from 'react'

const Reference = () => {

      
const count = useRef(0)
const handleClick = ()=>  {
    count.current++;
console.log('count:', count.current);

}

  return (
    <div>
        
<h1>use Ref Hook in React.js</h1>
<button onClick={handleClick} >Click me</button>


    </div>
  )
}

export default Reference
