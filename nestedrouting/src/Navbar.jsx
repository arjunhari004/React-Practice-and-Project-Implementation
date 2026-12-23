import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <div className='nav'>
      <Link className='link' to="/Home">Home</Link>
      <Link className='link' to="/About">About</Link>
      <Link className='link' to="/Contact">Contact</Link>
      <Link className='link' to="/Services">Services</Link>
      <Link className='link' to="/Dashboard">Dashboard</Link>
    </div>
  )
}

export default Navbar