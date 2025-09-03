import React from 'react'
import Nav from './components/Nav'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Error from './components/Error'


const App = () => {
  return (

    <>
      <Router>
        <Nav/>
        <Routes>
          <Route path='/signup' element = {<Signup/>}/>
          <Route path='/login' element= {<Login/>}/>
          <Route path='*' element = {<Error/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
