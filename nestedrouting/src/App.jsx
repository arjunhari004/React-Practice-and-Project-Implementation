import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Contact from './Contact'
import Services from './Services'
import About from './About'
import Dashboard from './Dashboard'
import Navbar from './Navbar'
import Profile from './Profile'
import Order from './Order'
import Settings from './Settings'
import "./App.css"

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/Home' element={<Home />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Services' element={<Services />} />
        <Route path='/About' element={<About />} />

        <Route path='/Dashboard' element={<Dashboard />}>
          <Route path='Profile' element={<Profile />} />
          <Route path='Order' element={<Order />} />
          <Route path='Settings' element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App