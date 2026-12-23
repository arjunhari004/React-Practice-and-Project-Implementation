import React from 'react'
import { useParams } from 'react-router-dom'
const Productdetails = () => {
    let x= useParams()
   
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
    let data= products.find((ele)=>{
        return ele.id==Number(x.id)
    })
  
  return (
    <div>
        <p>Product Name:{data.item}</p>
        <p>Product Price:{data.price}</p>
        <button>Add to Carts</button>
    </div>
  )
}
export default Productdetails