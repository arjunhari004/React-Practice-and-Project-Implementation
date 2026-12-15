// import React from 'react'
// import { useState } from 'react'
// const App = () => {
//   let [name,setName]=useState("")
//   let [password,setPassword]=useState("")
//   let [email,setEmail]=useState("")
//   let [city,setCity]=useState("")
//   let [feedback,setFeedback]=useState("")
//   function handlename(event){
//     // console.log(event.target); //input
//     // console.log(event.target.value);  //gives value
//   setName(event.target.value)    
    
//   }
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(name);
//     console.log(password); 
//     console.log(email);
//     console.log(city);
//     console.log(feedback);
    
    
//   }
//   function handlepassword(event){
//     setPassword(event.target.value)
//   }
//   function handleemail(event){
//     setEmail(event.target.value)
//   }
//   function handleselect(event){
//     setCity(event.target.value)
//   }
//   function handletextarea(event){
//     setFeedback(event.target.value)
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">User Name :</label>
//         <input value={name} onChange={handlename} type="text" />
//         <br /><br />
//         {/* <button>Submit</button> */}

//         <br /><br />

//         <label htmlFor="">Password :</label>
//         <input type="text" value={password} onChange={handlepassword} />
//         <br /><br />
//         {/* <button>Submit</button> */}

//         <br /><br />

//         <label htmlFor="">Email :</label>
//         <input value={email} onChange={handleemail} type="text" />

//         <br /><br />


//         <label htmlFor="">Select City</label>
//         <select name="" id="" value={city} onChange={handleselect}>
//           <option value="">--select--</option>
//           <option value="blr">Bangalore</option>
//           <option value="hyb">Hyderabad</option>
//           <option value="koc">Kochi</option>
//         </select>
//           <br /><br />
//         <label htmlFor="">Feedback</label>
//         <textarea name="" id="" value={feedback} onChange={handletextarea}></textarea>
//          <br /><br />
//          < button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App


//RADIO BUTTON

// import React,{useState} from 'react'

// const App = () => {
//   let[payment,setPayment]=useState("UPI")
//   function handleradio(event){
//     setPayment(event.target.value)
//   }
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(payment);
    
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">Payment Method </label>
//         <input onChange={handleradio} type="radio" name='payment' value="CASH" checked={payment=="CASH"}/>CASH
//         <input onChange={handleradio} type="radio" name='payment' value="UPI" checked={payment=="UPI"} />UPI
//         <input onChange={handleradio} type="radio" name='payment' value="CARD" checked={payment=="CARD"} />CARD
//         <br /><br />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }
// export default App




//CHECKBOX


import React from 'react'

const App = () => {
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <label htmlFor=""></label>
      </form>
    </div>
  )
}

