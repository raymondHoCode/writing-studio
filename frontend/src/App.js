
import axios from "axios"
import { useState } from "react"

function App() {
   const [prompt, setPrompt] = useState("")
 const [scene, setScene] = useState("")
 const generate = async () => {
  const res = await axios.post("http://localhost:8000/generate", {
   prompt
  })
  setScene(res.data.scene)
 }
 return (
  <div>
   <textarea onChange={(e) => setPrompt(e.target.value)} />
   <button onClick={generate}>Generate</button>
   <p>{scene}</p>
  </div>
 )

}

export default App;
