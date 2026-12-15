// import React from 'react'

// const App = () => {
//   function f1(user){
//     alert("After dec 15th classes will end")
//     console.log(user,"Shocked....");
    
//   }
//   return (
//     <div>
//       <button onClick={()=>{f1("Arjun")}} >Click</button>
//     </div>
//   )
// }
// export default App




import React, { useState } from 'react'

const App = () => {
  let[color,setcolor]=useState("Green")
  function over(){
    setcolor("yellow")
  }
  function out(){
    setcolor("crimson")
  }
  let x={backgroundColor:color,
    padding:"50px",
    width:"350px",
    color:"white"
  }

  return (
    <div onMouseOver={over} onMouseOut={out} style={x}>
      <h1>Mouse over & Mouse Out</h1>
    </div>
  )
}
