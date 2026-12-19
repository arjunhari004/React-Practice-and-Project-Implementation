import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  let [username, setUsername] = useState("")
  let [password, setPassword] = useState("")

  function handlename(event) {
    setUsername(event.target.value)
  }

  function handlepassword(event) {
    setPassword(event.target.value)
  }

  let navigate = useNavigate()

  function f1() {
    if (username === "Arjun" && password === "123") {
      navigate("/dashboard")
    }
    else {
      alert("Invalid Credentials")
    }
  }

  return (
    <div>
      <h1>Welcome to Login Page</h1>

      <input
        value={username}
        onChange={handlename}
        type="text"
        placeholder="Enter Username"
      />

      <br /><br />

      <input
        value={password}
        onChange={handlepassword}
        type="password"
        placeholder="Enter Password"
      />

      <br /><br />

      <button onClick={f1}>Login</button>
    </div>
  )
}

export default Login