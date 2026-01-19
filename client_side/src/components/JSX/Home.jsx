import React from 'react'
import { Link } from 'react-router-dom'
import '../CSS/Home.css'

function Home() {
  return (
    <div className='homePage'>
      <h1 className='homeMsg'>Welcome Home</h1>
      <div className="context">
        <div><Link to='/signup'>Signup</Link></div>
        <div><Link to='/login'>Login</Link></div>
      </div>
    </div>
  )
}

export default Home
