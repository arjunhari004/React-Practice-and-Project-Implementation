import React from 'react'
import Contact from './Contact'
import Navbar from './Navbar'
const App = () => {
  return (
    <div>
      <Browserrouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
      
      
      </Browserrouter>
    </div>
  )
}
export default App
