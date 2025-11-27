import React from 'react'

const Services = () => {
  return (
    <div>
      <a name="Services"></a>
      <div className='Services'>
          <h1>
             <span id='Cursed'>Cursed</span> <span className='red'>Domains</span>
            </h1>
        <div className="all-box">   
            <div className="box1">
                <i id="Design" className="fa-solid fa-pen-nib"></i>
                <h4>Web Design</h4>
                <p>Web design is the art of creating visually appealing and user-friendly websites that connect ideas with people. It blends creativity, technology, and strategy to craft digital experiences that not only look beautiful but also work smoothly across all devices. A good web design focuses on clear layouts, easy navigation.</p>
                <button>Read More</button>
            </div>
            <div className='box2'>             
                <i id="Web" className="fa-solid fa-code"></i>
                <h4>Web Development</h4>
                <p>The web is a global network that connects people, information, and technology. It allows anyone to share ideas, learn new things, and build communities across the world. From websites and online stores to social media and entertainment, the web has become an important part of everyday life.</p>
                <button>Read More</button>        
            </div>
            <div className="box3">
                <i id="Digital" className="fa-brands fa-digital-ocean"></i>
                <h4>Digital Marketing</h4>
                <p>Digital marketing is the practice of promoting products, services, or brands through online platforms. It uses tools like social media, websites, email, and search engines to reach and engage audiences around the world.build trust, and connect with customers in a fast and measurable way.</p>
                <button>Read More</button>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Services