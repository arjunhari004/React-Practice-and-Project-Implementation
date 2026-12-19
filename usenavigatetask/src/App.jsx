import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './Login'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Services from './Services'
import Dashboard from './Dashboard'


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>
      
      
      </BrowserRouter>
    </div>
  )
}
export default App
