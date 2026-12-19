import React from 'react'
import {useNavigate} from 'react-router-dom'
const Login = () => {
    let navigate=useNavigate()
    function f1(){
        navigate("/dashboard")
    }
  return (
    <div>
        <h1>Welocme to Login Page</h1>
        <button onClick={f1} >Login</button>
    </div>
  )
}

export default Login
