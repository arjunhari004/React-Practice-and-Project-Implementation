
import React, { createContext, useState } from 'react'
export let CartContext = createContext()
const CartProvider = ({ children }) => {
    let [count, setCount] = useState(6)
    return (
        <CartContext.Provider value={{ count, setCount }}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider
