import React from 'react'
import { CgPassword } from 'react-icons/cg'
import {useNavigate} from 'react-router-dom'
const Login = () => {
    let navigate=useNavigate()
    function f1(){
        navigate("/dashboard")
    }
  return (
    <div>
        <h1>Welocme to Login Page</h1>
        <input value={username} onChange={handlename} type="text" placeholder='Enter Username' />
        <br /><br />
        <input value={password} onChange={handlepassword} type="text" placeholder='Enter Password' />
        <br /><br />
        <button onClick={f1} >Login</button>
    </div>
  )
}

export default Login
