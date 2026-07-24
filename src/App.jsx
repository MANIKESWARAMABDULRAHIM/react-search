import React from 'react'
import Patients from './components/Patients'
import  AddDoctor from './components/AddDoctor'
import Home from './components/Home'
import Navbar from './components/Navbar'

function App() {
  return (
     <div>
       <Navbar/>
       {/* <AddDoctor/>
       <Home/> */}
       <Patients/>
     </div>
      
  )
}
export default App