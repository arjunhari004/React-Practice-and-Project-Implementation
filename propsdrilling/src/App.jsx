
// import React from 'react'
// import India from './India'

// export const App = () => {
//     let products = "Makeup Kit"

//     return (
//         <div>
//             <India data={products} />
//         </div>
//     )
// }

// export default App




import React from 'react'
import Navbar from './Navbartask/Navbar'
import './App.css'

const App = () => {
  let count = 6;

  return (
    <div>
      <Navbar data={count}/>
    </div>
  )
}

export default App

