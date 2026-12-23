import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from './Home'
import Productdetails from './Productdetails'


const App = () => {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<Productdetails/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App