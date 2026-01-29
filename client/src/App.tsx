import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(()=>{
    fetch(`http://localhost:4000/api/message`)
    .then((res)=>res.json())
    .then((res)=>setMessage(res.message))
  },[])

  return (
    <>
      <h1>welcome to chai code editor</h1>
      <p className="read-the-docs">
        Data {message}
      </p>
    </>
  )
}

export default App
