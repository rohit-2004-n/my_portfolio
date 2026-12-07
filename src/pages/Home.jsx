import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero1'
import Work from '../component/Work'
import Skills from '../component/Skills'
import About from '../component/About'
import Contact from '../component/Contact'
import Footer from '../component/Footer'

function Home() {
  return (
    <div>
<Navbar/>
<Hero/>
<Work/>    
<Skills/>
<About/>
<Contact/>
<Footer/>
     </div>
  )
}

export default Home