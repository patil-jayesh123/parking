import React from 'react'

//step 1 :-import react router

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Service from './Component/Service'
import Page_not_found_404 from './Component/Page_not_found_404'

const App = () => {
  return (
    <>
    <Router>

      {/* navbar */}
        <Navbar/>

      <Routes>

        {/* route */}
        <Route path='/' element={<Home />}></Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='/Contact' element={<Contact/>}></Route>
        <Route path='/Service' element={<Service/>}></Route>
        <Route path='*' element={<Page_not_found_404/>}></Route>
      </Routes>
    </Router>

    </>
  )
}

export default App
