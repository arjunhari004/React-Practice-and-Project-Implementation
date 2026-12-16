import React,{useEffect,useState} from 'react'

const App = () => {
  let[count,setcount]=useState(0)
    useEffect(()=>{
      console.log("useeffect executed");
      
    },[count])
    function handlechange(){
      setcount(count+1)
    }
  return (
    <div><p>Count:{count}</p>
        <button onClick={handlechange} >Increment</button>
    </div>
  )
}
export default App