import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <ul>
        <li>

            <Link to="/">Back</Link>
           
            <Link to="/about">Auto start</Link>
        </li>




      </ul>
    </div>
  )
}

export default Navbar
