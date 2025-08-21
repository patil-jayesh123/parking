import React from 'react'
import { NavLink } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  return (
   <>
   <nav className="navbar navbar-expand-lg bg-dark">
    <div className="container-fluid">
       <a className="navbar-brand" href="#"><h2 className='text-warning'>React Router</h2></a>
       <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
       </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav fw-bold">
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/About">About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/Contact">Contact</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/Service">Services</NavLink>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
   </>
  )
}

export default Navbar
