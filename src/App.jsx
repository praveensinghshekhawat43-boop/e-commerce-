
import './App.css'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar  from './Page/Navbar.jsx'
import About from '../src/Page/About.jsx'
import Contact from '../src/page/Contact.jsx'
import Home from '../src/page/Home.jsx'

function App() {

  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Contact' element={<Contact/>} />
      </Routes>
    </Router>
  )
}

export default App
