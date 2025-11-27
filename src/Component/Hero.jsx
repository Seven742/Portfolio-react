import React from 'react'
import profilePic from '../assets/profile.jpg';
const Hero = () => {
    const Image = 'assets/profile.jpg'
  return (
    <div className='Hero'>
       <div>
            <h4 className='text'>
                <span className='text-h4'>Hello,</span><span className='red'>I am</span>
            </h4>
            <h1 className='typing'>Web Developer</h1>
            <h3 id='text-h3'>Full Stack Developer & Creative Designer</h3>
            <p id='detail-text'>Hi, I’m Seven — a passionate developer and designer who loves experimenting <br />
                     with modern web technologies. I enjoy creating clean,
                     Always learning, always building.</p>

             <div className='icon-medai'>
            <img className='fb' src="https://i.pinimg.com/736x/1e/78/a4/1e78a4e813ca68fe78a876319f2ecd03.jpg" alt="" />
           <img className='twi' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyKBKv5xIvDh6ntatVWRLcuTM492QY93MkHw&s" alt="" />
           <img className='tg' src="https://i.pinimg.com/736x/f6/9a/1e/f69a1e6b9e989fe09176dabd2b6cf613.jpg" alt="" />
           <img className='tp' src="https://i.pinimg.com/736x/8f/16/6e/8f166ef58816d33aa6b770ea01fa4d59.jpg" alt="" />
           </div>

            <button className='btn1'>Portfolio</button>
            <button className='btn2'>Downlord CV</button>
           
       </div>
       <div className='Image-profile'>
            <img id='profilePic' src={profilePic} alt="" />
       </div>
    </div>
  )
}

export default Hero