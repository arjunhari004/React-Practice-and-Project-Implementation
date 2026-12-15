// import React,{useState} from 'react'

// const Task2d6 = () => {
//     let [skills,setskills]=useState(["HTML","CSS","JS"])
//     console.log(skills);
//     function handle(){
//         setskills([...skills,"React"])
//     }
    
//   return (
//     <div>
//         {skills.map((ele)=>{
//             return(
//                 <ul>
//                     <li>{ele}</li>
//                 </ul>
//             )
//         }
//         )}
//         <button onClick={handle}>Add skill</button>
//     </div>
//   )
// }
// export default Task2d6


// In above code there is problem skills add multiple skills



import React, { useState } from 'react'

const Task2 = () => {
    let [skills,setSkills]=useState(
        ["HTML","CSS","JAVASCRIPT"]
    )
    console.log(skills);// []
    function handle(){
        let newSkill="REACT";
        if(!skills.includes(newSkill)){
            setSkills([...skills,"REACT"])
        }
        else{
            alert("Skill already exists!")
        }
            
    }
    
  return (
    <div>
        {skills.map((ele)=>{
            return (
                <ul>
                    <li>{ele}</li>
                </ul>
            )}
        )}
        <button onClick={handle}>Change Skill</button>
    </div>
  )
}

export default Task2