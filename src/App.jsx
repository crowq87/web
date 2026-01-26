import React from 'react'

import { Route, Routes } from'react-router-dom';

import Home from'./Home';
import About from'./About';
import Homepage from './homepage';
import Navbar from './Navbar'
import Footer from './Footer'
import Card from './Card';
import Signin from './Signin';
import Signup from './Signup';
import './App.css'

function App() {


  return (
    <>
     <div class="app-wrapper">
      <Navbar />
      <div class="flex-grow-1 text-center">
      

      <Routes>
        <Route path='/homepage' element={ <Homepage/> }/>
        <Route path='/home' element={ <Home/> }/>
        <Route path='/about' element={ <About/> }/>
        <Route path='/signin' element={ <Signin/> }/>
         <Route path='/signup' element={ <Signup/> }/>
      </Routes>
            
      </div>

      






     <Footer />
      </div>
    </>
  )
}

export default App
