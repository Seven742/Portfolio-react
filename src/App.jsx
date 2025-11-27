import React from 'react'
import Header from './Component/Header'
import Hero from './Component/Hero'
import About from './Component/About'
import Services from './Component/Services'
import Portfolio from './Component/Portfolio'
import Contact from './Component/Contact'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <About/>
      <Services/>
      <Portfolio/>
      <Contact/>
    </div>
  )
}

export default App