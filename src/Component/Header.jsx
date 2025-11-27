import React from 'react'

const Header = () => {
  return (
   <div>
    <a name="Home"></a>
     <div className='Header-continer'> 
        <h2>Portfolio.</h2>
        <div className='Navbar'>
            <ul>
                <li><a href="#Home">Home</a></li>
                <li><a href="#About">About</a></li>
                <li><a href="#Services">Services</a></li>
                <li><a href="#Project">Projects</a></li>
                <li><a href="#Contacts">Contacts</a></li>
            </ul>
        </div>
    </div>
   </div>
  )
}

export default Header