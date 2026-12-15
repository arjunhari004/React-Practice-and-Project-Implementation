// import React from 'react'
// import Productsdetails from './Productsdetails'

// const Productslist = () => {
//   return (
//     <div>
//       <Productsdetails item="Mobile" price={20000}/>
//       <Productsdetails item="Laptop" price={50000}/>
//       <Productsdetails item="Tablet" price={15000}/>
//     </div>
//   )
// }

// export default Productslist;



// import React from 'react'
// import Productdetails from './Productsdetails'
// const Productslist = () => {
//   let details={
//     item:"Shoes",
//     price:4500,
//     brand:"nike"
//   }
//   return (
//     <div>
//       <Productdetails data={details}/>
//     </div>
//   )
// }
// export default Productslist




import React from 'react'
import Productsdetails from './Productsdetails'

const Productslist = () => {
  return (
    <div>
      <Productsdetails item="Laptop" brand="hp"/>
      <Productsdetails item="Watch" brand="Fasttrack"/>
      <Productsdetails item="Laptop"/>
      <Productsdetails />
    </div>
  )
}

export default Productslist;