import React from 'react'
import Header from './Header'

const Navbar = (x) => {
    let {data}=x
  return (
    <div className='nav'>
        <h2>ShopZone</h2>
        <div className='menu'>
            <span>Home</span>
            <span>Order</span>
            <span>About</span>
        </div>
        <Header data1={data}/>

    </div>
  )
}
export default Navbar
