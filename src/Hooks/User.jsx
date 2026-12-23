// import React from "react";
// import { useParams } from "react-router-dom";

// const User = () => {
//   const { id } = useParams();
//   return (
//     <div>
//       <h2>user Detail</h2>
//       <h2>User ID: {id}</h2>
//       <h3>Product Name</h3>
//     </div>
//   );
// };

// export default User;

import {useParams} from 'react-router-dom'

const User = () => {
const {id} = useParams()

  return (
    <div>
      <h2>Users Details</h2>
      <h2>Users id: {id}</h2>
      <h3>Product Name</h3>

    </div>
  )
}

export default User
