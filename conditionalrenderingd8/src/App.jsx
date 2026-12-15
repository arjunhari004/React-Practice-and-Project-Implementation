div// import React from 'react'

// const App = () => {
//   let isLoggedin=true;
//   if(isLoggedin){
//     return <h1>Welcome back,user!</h1>
//   }
//   else{
//     return <h1>Please Login</h1>
//   }
//   const App =() => {

//   }
//   return (
//     <div>App</div>
//   )
// }


// const App = () = {
//   let isLoggedin=true;
//   return (
//     <div>
//     {isLoggedin}
//     </div>
//   )
// }





// import React from 'react'

//  const App = () => {
//   let[isLoggedin,setIsLoggedin]= useState(true)
//   return (
//     <div>
//       {isLoggedin ?
//       (
//         <div>
//           <h1>Welcome back,User!</h1>
//           <button onClick={( setIsLoggedin(false))
//           }>Logout</button>
//         </div>
//       ):
//       (
//         <div>
//           <h1>Please Login to access the website</h1>
//           <button onClick={()=>{isLoggedin(true)}}>Login</button>
//         </div>
//       )}
//     </div>
//   )
// }
// export default App




// 3/12/26

// import { useRef } from "react"

// const App = () => {

//   let myRef = useRef(null)

//   function handle(){
//     console.log(myRef);  //It will return one object - {current : input}
//     console.log(myRef.current);   //cureent is an attribute in useRef - Its value is undefined as default. but now we give null and points to input
//     myRef.current.focus()
//   }
//   return (
//     <div>
//       <input ref={myRef} type="text" />    {/*   ref is an attribute */}
//       <button onClick={handle}>Click</button>
//     </div>
//   )
// }
// export default App




// Example 2

// import { useRef, useState } from "react"
// const App = () => {

//   let [count,setCount] = useState(0)
//   let countRef = useRef(0)

//   function handlestate(){
//     setCount(count+1)
//   }

//   function handleref(){
//     countRef.current = countRef.current+1
//     console.log(countRef.current);
    
//   }
//   return (
//     <div>
//       <p>State Count : {count}</p>
//       <button onClick={handlestate}>State Increment</button>

//       <p>Ref Count : {countRef.current}</p>
//       <button onClick={handleref}>Ref Increment</button>
//     </div>
//   )
// }
// export default App



// import React from 'react'
// import { useState } from 'react'
// const App = () => {
//   let [name,setName]=useState("")
//   function handlename(event){
//     // console.log(event.target); //input
//     console.log(event.target.value);  //gives value
//   setName(event.target.value)    
    
//   }
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(name);
    
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">User Name :</label>
//         <input value={name} onChange={handlename} type="text" />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App






import React from 'react'
import { useState } from 'react'
const App = () => {
  let [name,setName]=useState("")
  let [password,setPassword]=useState("")
  function handlename(event){
    // console.log(event.target); //input
    // console.log(event.target.value);  //gives value
  setName(event.target.value)    
    
  }
  function handlesubmit(event){
    event.preventDefault()
    console.log(name);
    console.log(password);
    
    
  }

  function handlepassword(event){
    setPassword(event.target.value)

  }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <label htmlFor="">User Name :</label>
        <input value={name} onChange={handlename} type="text" />
        <button>Submit</button>
        <br /><br />

        <label htmlFor="">Password :</label>
        <input type="text" value={password} onChange={handlepassword} />
        <br /><br />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App

