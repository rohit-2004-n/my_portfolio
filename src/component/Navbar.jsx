import React from 'react'
import {navMenu} from '../assets/asstes.js'
import { FaArrowRight } from 'react-icons/fa6'
function Navbar() {
  return ( 
 <div className='fixed w-full py-4 z-50 backdrop-blur-3xl'>
  <div className='max-w-7xl mx-auto px-6'>
    <div className='flex justify-between items-center'> 
      <div className='text-2xl font-bold text-zinc-800'>
        <span className='text-teal-800 font-orbitron'>ROHIT - </span>
        <span className=' font-orbitron'>NEVAREKAR</span>
      </div>
   <div className='hidden md:flex space-x-8 border  border-gray-200 rounded-full px-10 py-4'>

   { navMenu.map((item,index)=>(<a key={index}      href={`#${item}`}>{item}</a>))}
 
    </div> 
 

<div><a href="./Rohit_Nevarekar.pdf" className='px-10 py-4 border border-zinc-800 rounded-full flex items-center gap-2 cursor-pointer text-slate-500 hover:text-slate-800 hover:translate-y-1'>Resume <FaArrowRight className='text-gray-500 text-sm' /></a></div>


    </div> 
  </div>
</div>
  )
}

export default Navbar