import React from 'react'
import { Link } from 'react-router-dom'
import AddRecipe from './AddRecipe'

const Nav = () => {
  return (
    <div className='nav-bar'>
        <Link 
            to ="/"
            style={{color:"white",textDecoration:"none",fontSize:"1.5rem"}}
        >
            Menu
        </Link>
        <Link 
            to = "/addrecipe"
            style={{color:"white",textDecoration:"none",fontSize:"1.5rem"}}
        >
            Add Items
        </Link>
    </div>
  )
}

export default Nav