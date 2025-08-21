import React from 'react'
import { NavLink } from 'react-router-dom'

const Page_not_found_404 = () => {
  return (
   <>
   <center>
    <h1 style={{color:"red"}}>404 Not Found</h1>
   <h3>Looking for something?</h3>
       <p>We're sorry. The Web address you entered is not a functioning page on our site.</p>
       <hr/>

      <NavLink to={"/"}><button className='btn btn-success'>Go To Home Page</button></NavLink>
      </center>
   </>
  )
}

export default Page_not_found_404
