import React from 'react'
import { airtelContext} from './CONTEXT/Network'
import Parent from './Parent';
const App = () => {
      let user="Arjun";
  return (
    <div>
      <airtelContext.Provider value={user}>
        <Parent/>
        </airtelContext.Provider>
    </div>
  )
}
export default App
