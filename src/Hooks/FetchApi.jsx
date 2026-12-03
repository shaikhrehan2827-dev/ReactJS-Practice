// import React, { useEffect, useState } from 'react'

// const FetchApi = () => {


//     const[data,setData] = useState(null)

//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/posts')
//         .then((response)=> response.json())
//         .then((json)=>setData(json))
//     },[])

//     // request and response, next

//     // 1. Request : client - side scripting
//     // 2. response : Backend (server side + Data base )
//     // 3. next : ready for next data execution

//   return (
//     <div>

// <h2>Fetch API data using JsonPlacholder</h2>
// {
//     data ? <p>{data.title}</p> : <p>loading... or data not </p>

// }

// {
//     data ? <p>{data.id}</p> : <p>loading... or data not found</p> 
// }
// {
//         data ? <p>{data.body}</p> : <p>loading... or data not found</p> 

// }
// {/* {
//         data ? <img src={data.url}  /> : <p>loading... or data not found</p> 

// } */}



      
//     </div>
//   )
// }

// export default FetchApi




import React, { useEffect, useState } from 'react'

const FetchApi = () => {

    // const [data, setData] = useState(null)

    // useEffect(() => {

    //     fetch('https://jsonplaceholder.typicode.com/posts')
    //         .then((response) => response.json())
    //         .then((json) => setData(json))
    //         .catch((error) => console.log(error))

    // }, [])

const [data,setData] = useState(null)
useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response)=>response.json())
    .then((json)=>setData(json))
    .catch((error)=>console.log((error))
    )
},[])

    return (
        <div>
{/* 
            <h2>Fetch API Data using JSONPlaceholder</h2>

            {
                data ? (
                    data.map((item) => (
                        <div key={item.id}>

                            <h3>ID: {item.id}</h3>

                            <h4>Title: {item.title}</h4>

                            <p>Body: {item.body}</p>

                            <hr />

                        </div>
                    ))
                ) : (
                    <p>Loading...</p>
                )
            } */}

{
data ? (
    data.map((item)=>(
        <div key={item.id} >
        <h3>ID : {item.id}</h3>
        <h3>ID : {item.title}</h3>
        <h3>ID : {item.body}</h3>
        <hr/>

        </div>

    ))

) : (
    <p>Loading...</p>
)

           
}
        </div>
    )
}

export default FetchApi
