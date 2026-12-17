import React from 'react'
import {Link} from "react-router-dom"
export const Navbar = () => {
  return (
    <div className='nav' >
        <Link className='l' to="/Home">Home</Link>
        <Link className='l' to="/About">About</Link>
        <Link className='l' to="/Contact">Contact</Link>
        <Link className='l' to="/Services">Services</Link>
    </div>
  )
}
export default Navbar
