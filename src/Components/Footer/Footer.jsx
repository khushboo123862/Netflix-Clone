import React from 'react'
import './Footer.css'
import f  from '../../assets/f.png'
import inta  from '../../assets/inta.png'
import twi from '../../assets/twi.png'
import youtube from '../../assets/youtube.jpeg'


const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-icons'>
      <img src={f}  alt='' />
       <img src={inta}  alt='' />
       <img src={twi}  alt='' />
       <img src={youtube}  style={{width:"60px"}} alt='' />
      </div>
      <ul>
        <li>Audio Description</li>
         <li>Help Center</li>
          <li>Gift Cards</li>
          <li>Media Center</li>
          <li>Investor Relation</li>
          <li>Jobs</li>
          <li>Terms of use</li>
          <li>Privacy</li>
          <li>Legal Notices</li>
          <li>Cookie Preferences</li>
          <li>Corporate Information</li>
          <li>Contact Us</li>
      </ul>
     <p className='copyright-text'>@ 1997-2023 Netflix, Inc.</p>
    </div>
  )
}

export default Footer
