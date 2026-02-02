import {Routes,Route} from "react-router-dom"
import SignUp from "./components/Signup";
import Home from "./components/Home";
import Test from "./components/test"
import Hello from "./components/Hello";

import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
           <Route path="/signup/:role" element={<SignUp />} />
<Route path="/test" element={<Test/>}/>
        <Route path="/hello" element={<Hello/>} />

    </Routes>
  )
}

export default App
