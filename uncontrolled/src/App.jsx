// import React, { useRef } from 'react'

// const App = () => {
//   let nameRef= useRef(null)
//   let passworfRef= useRef(null)
//   let selectRef = useRef()
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(nameRef.current.value);
//     console.log(passwordRef.current.value);
//     console.log(selectRef.current.value);
    
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">UserName:</label>
//         <input ref={nameRef} type="text" />
//         <br /><br />
//         <label htmlFor="">Password:</label>
//         <input ref={passworfRef} type="text"/>
//         <br /><br />

//         <label htmlFor="">Choosecity</label>
//         <select ref={selectRef} name="" id="">
//           <option value=""></option>
//           <option value="Hyd">Hydrabad</option>
//           <option value="Blr">Banglore</option>
//           <option value="Chn">Chennai</option>
        
//         </select>
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }
// export default App



import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
const App = () => {
  return (
    <div>
      <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Welcome To instagram <FaInstagram style={{color:"crimson",fontSize:"25px"}} /></h1>
      <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Welcome To Whatsapp <IoLogoWhatsapp style={{color:"green",fontSize:"25px"}} /></h1>
      <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Sign in To Email <HiOutlineMail style={{color:"red",fontSize:"25px"}} /></h1>
    </div>
  )
}
export default App
