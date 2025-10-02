import { BrowserRouter,Routes,Route} from 'react-router-dom'

import './App.css'
import {Landing} from "./Pages/Landing"
import {Signin} from "./Pages/Signin"
import {Dashboard} from "./Pages/Dashboard"
import {Signup} from "./Pages/Signup"
function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}></Route>
        <Route path="/Signup" element={<Signup/>}></Route>
        <Route path="/Signin" element={<Signin/>}></Route>
        <Route path="/Dashboard" element={<Dashboard/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
