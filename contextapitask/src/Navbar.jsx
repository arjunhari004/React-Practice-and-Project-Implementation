
import React, { useContext } from 'react'
import { CartContext } from './Cart'
const Navbar = () => {
    let { count } = useContext(CartContext)
    return (
        <nav className="navbar">
            <h1 className="logo">ShopZone</h1>
            <div className="navlinks">
                <a href="/">Home</a>
                <a href="/order">Order</a>
                <a href="/about">About</a>
            </div>

            <div className="cart">
                Cart:{count}
            </div>
        </nav>
    )
}
export default Navbar
