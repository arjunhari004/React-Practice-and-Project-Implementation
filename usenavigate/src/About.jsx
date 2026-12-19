
import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  let navigate = useNavigate()

  function f1() {
    navigate("/contact")
  }

  function f2() {
    navigate("/")
  }

  return (
    <div>
      <h1>Welcome to About Page</h1>

      <button onClick={f1}>Go to Contact</button>
      <button onClick={f2}>Go to Home</button>
    </div>
  )
}

export default About
