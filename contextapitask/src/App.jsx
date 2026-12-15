
import React from 'react'
import Navbar from './Navbar'
import CartProvider from './Cart'
import './App.css'

const App = () => {

    return (
        <CartProvider>
            <Navbar />
        </CartProvider>
    )
}

export default App
