import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Nav from './components/Nav'
import Footer from './components/Footer'

import Home from './pages/Home'
import Search_Results from './pages/Search_Results'
import Room_Details from './pages/Room_Details'
import NotFound from './pages/NotFound'

function App() {

  return (
    <>
      <Nav />

      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/search' element={<Search_Results />} />
          <Route path='/room_details' element={<Room_Details />} />
          <Route path='*' element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
