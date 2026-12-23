import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  let navigate = useNavigate()

  function f1() {
    navigate('/Dashboard')
  }

  return (
    <div className='login'>
      <h1>Welcome to login page</h1>
      <button onClick={f1}>Login</button>
    </div>
  )
}

export default Login