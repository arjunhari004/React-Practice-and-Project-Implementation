//24/11/2026

// import React from 'react'

// const Productsdetails = (x) => {
//     // console.log(x);
//     // console.log(x.item);

//     let {item,price} = x;

//     return (
//         <div>
//             <p>Product name: {item}</p>
//             <p>Product Price: {price}</p>
//         </div>
//     )
// }

// export default Productsdetails;



// import React from 'react'

// const Productsdetails = (x) => {

//   // console.log(x);
//   // console.log(x.data.brand);

//   let {data:{item,price,brand}} = x;

//   return (
//     <div>
//       <h1>Product Name: {item}</h1>
//       <h1>Product Price: {price}</h1>
//       <h1>Product Brand: {brand}</h1>
//     </div>
//   )
// }

// export default Productsdetails;



import React from 'react'

const Productsdetails = (x) => {
  console.log(x);  //{item:"laptop",brand:"hp"}

  let {item="bag", brand="skybags"} = x;

  return (
    <div>
      <p>Item Name: <b>{item}</b></p>
      <p>Brand: <b>{brand}</b></p>
      <hr />
    </div>
  )
}

export default Productsdetails;