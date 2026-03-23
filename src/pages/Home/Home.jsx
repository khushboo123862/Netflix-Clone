import React from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import will from '../../assets/will.png'
import max from '../../assets/max.png'
import btn from '../../assets/btn.png'
import info from '../../assets/info.png'
import TitleCards from '../../Components/TitleCards/TitleCards'
import Footer from '../../Components/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src={will}    alt='' className='banner'  />
        <div className='hero-caption'>
          <img src={max} alt='' className='caption'/>
          <p>Stranger Things is a sci-fi horror series set in a small town where a boy’s disappearance uncovers secret experiments and a dangerous parallel world.
             It follows a group of kids and a mysterious girl named Eleven as they face supernatural threats.
              The show mixes suspense, friendship, and 80s nostalgia, making it both exciting and emotional. </p>
              <div className='hero-btn'>
                <button className='btn  ' ><img src={btn} alt='' />Play</button>
                <button className='btn dark-btn ' ><img src={info} alt='' />More Info</button>
              </div>
           </div>
          <TitleCards/>
     </div>
 <div className='more-cards'>
      <TitleCards title={"Blockbuster Movies"}/>
      <TitleCards title={"Only one Netflix"}/>
      <TitleCards title={"Upcoming"}/>
      <TitleCards title={"Top Pics for you"}/>
     </div>
     <Footer/>
    </div>
  )
}

export default Home
