import React from 'react'
import {Link} from "react-router-dom"
export const Navbar = () => {
  return (
    <div className='nav' >
        <Link className='l' to="/">Home</Link>
        <Link className='l' to="/">About</Link>
        <Link className='l' to="/">Contact</Link>
        <Link className='l' to="/">Services</Link>
    </div>
  )
}
export default Navbar
