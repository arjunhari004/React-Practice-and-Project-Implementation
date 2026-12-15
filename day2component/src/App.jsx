// import Navbar from "./Navbar"

// function App(){
//   return(
//    <div>
//     <h1>3rd day of react class </h1>
//     <Navbar/>
//    </div>
//   )
// }
// export default App



import { Component } from "react";
import "./App.css"
class App extends Component{
  render(){
    return(
      // <h1 style={{color:"red",backgroundColor:"lightblue"}}>This is class based Component</h1>
      <p className="x">Example For css</p>
    )
  }
}
export default App



// here we are using extends keyword to inherit the react features
// from component(base class)class