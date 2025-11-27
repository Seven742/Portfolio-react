import React from 'react'

const About = () => {
  return (
    <div>
        <a name="About"></a>
        <div className='About'>
        
        <div>
            <img id='Seven' src="https://i.pinimg.com/736x/00/21/ec/0021ec60d47072c650cdc266e2b113fd.jpg" alt="" />
        </div>
        <div className='title-text'> 
            <div className='title'>
                <h1>
                    <span id='About-text'>About</span> <span className='red'>Me</span>
                </h1>
                <p id='text1'>I’m a creative person who loves technology, design, and learning new <br /> things. I enjoy turning small ideas into real projects that make people <br /> smile. Welcome to my personal space on the web!</p>
                <p id='text2'>I’m a creative person who loves technology, design, and learning new <br /> things. I enjoy turning small ideas into real projects that make people <br /> smile. Welcome to my personal space on the web!</p>
            </div>
            <div className="btn-logo">
                <button>React</button>
                <button className='btn-html'>HTML</button>
                <button className='btn-css'>CSS</button>
                <button className='btn-java'>Java</button>
            </div>
            <div className='btn-Services'>
                <button>Explore Services</button>
            </div>
        </div>

    </div>
    </div>
  )
}

export default About