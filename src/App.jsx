import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from './Pages/Home'
import About from './Pages/About'
import Skills from './Pages/Skills'
import Resume from './Pages/Resume'
import PortFolio from './Pages/PortFolio'
import Certificates from './Pages/Certificates'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar';

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/skills' element={<Skills/>}/>
          <Route path='/resume' element={<Resume/>}/>
          <Route path='/portfolio' element={<PortFolio/>}/>
          <Route path='certificates' element={<Certificates/>}/>
          <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App