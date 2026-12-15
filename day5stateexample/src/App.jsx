// import React from 'react'
// const App = () => {
//   let count=0;
//   function f1(){
//     count++ ;  //count=count+1
//     console.log(count);
    
//   }
//   return (
//     <div>
//       <p>Count: <b>{count}</b></p>
//       <button onClick={f1}>Increment+</button>
//     </div>
//   )
// }
// export default App


// import React, {useState} from 'react'
// const App = () => {
//   let [branch,setBranch]= useState("Kochi")
//   function qspiders(){
//     setBranch("Some Where....(❁´◡`❁) ")
//   }
//   return (
//     <div>
//       <p>Branch name: <b>{branch}</b></p>
//       <button onClick={qspiders}>Change Branch</button>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Shoppingd7 from './Shoppingd7'

// import Counter from './Counter'

export const App = () => {
  return (
    <div>
      <Shoppingd7/>
     
    </div>
  )
}
export default Shoppingd7