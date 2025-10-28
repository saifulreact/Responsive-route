import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='py-5 bg-green-300'>
      <div className="container">
          <div className="main_div flex justify-between">
            <div className="logo">
                <h1 className='text-4xl text-black font-bold'>Saiful Islam</h1>
            </div>
            <div className="menu text-xl">
                <ul className='flex gap-5'>
                    <li><Link  to="/">Home</Link></li>
                    <li><Link  to="/about">About</Link></li>
                    <li><Link  to="/contact">Contact</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    
                </ul>
            </div>
            <div className="btn flex gap-5">
                <a href="/signin">Sing In</a>
                <a href="/signup">Sing Up</a>
            </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
