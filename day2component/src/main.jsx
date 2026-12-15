
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(

    <App />
 
)


// createRoot()--it creates the connection between your html and react application
// createRoot()-->present inside the react-dom library so we have to import it
// and it is named module so we are using{}


// Step 1:we are getting the div element
// document.getElementbyId('root)


// Step2: inside the div element we are inserting 
// App component

