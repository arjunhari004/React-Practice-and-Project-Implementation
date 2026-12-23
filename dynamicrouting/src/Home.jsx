import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    let products = [
        {
            id: 101,
            item: "Mobile",
            price: 17000
        },
        {
            id: 102,
            item: "Laptop",
            price: 54000
        },
        {
            id: 103,
            item: "Headphones",
            price: 7000
        }
    ]

    return (
        <div>
            <h1>Explore the trending items</h1>

            {products.map((ele) => {
                return (
                    <div key={ele.id}>
                        <p>{ele.item}</p>
                        <p>₹{ele.price}</p>
                        <Link to={`/product/${ele.id}`}>
                            <button>View Details</button>
                        </Link>
                        <hr />
                    </div>
                )
            })}
        </div>
    )
}

export default Home