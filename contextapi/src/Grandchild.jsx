import React, {useContext}from 'react'
import { airtelContext } from './CONTEXT/Network'

const Grandchild = () => {
    let data=useContext(airtelContext)
    console.log(data);
    
  return (
    <div>
        <p>Customer name: {data}</p>
    </div>
  )
}
export default Grandchild