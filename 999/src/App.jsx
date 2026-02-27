import React from 'react'
import { useState } from 'react'
const App = () => {
 const [button,setButton]= useState(true)
 const [value,setVale] = useState(0)
 console.log(button);
  return (
    <div>
      
      <button onClick={()=>setButton(!button)}>{button?"Login":"Logout"}</button>
      <h1>{value>=0?value:"you are going out of range"}</h1>
      <button onClick={()=>setVale(value+1)}>inccrement</button> 
      <button onClick={()=>setVale(value-1)}>deccrement</button> 
      <button onClick={()=>setVale(0)}>Reset</button> 
    </div>
  )
}

export default App