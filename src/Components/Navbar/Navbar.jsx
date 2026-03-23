import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search.png'
import alarm from '../../assets/alarm.png'
import user from '../../assets/user.png'
import OIP from '../../assets/OIP.webp'


const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='navbar-left'>
        <img src={logo} style={{ height:"auto"}} alt='' />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
         </ul>
      </div>
      <div className='navbar-right'>
        <img src={search} alt=''  className='icons' style={{width:"20px"}}/>
        <p>Children</p>
         <img src={ alarm } alt='' className='icons'  style={{width:"20px"}}/>

         <div className='navbar-profile'>
             <img src={user} alt='' className='user'  style={{width:"20px"}}/>
          <img src={OIP} alt='' className=''  style={{width:"20px"}}/>

           <div className='dropdown'>
              <p>Sign out of Netflix</p>
            </div>

          </div>
           
      </div>
    </div>
  )
}

export default Navbar
