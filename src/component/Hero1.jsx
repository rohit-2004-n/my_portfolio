import React from "react";
import { FaArrowRight } from 'react-icons/fa6'
import { assets } from "../assets/asstes";
 

function Hero() {
  return (
    <div id="Home" className="min-h-screen flex items items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1  lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl  sm:text-6xl  md:text-7xl font-bold mb-10">

             <span className="text-cyan-700"> Full Stack </span>
              <span className="text-zinc-700">  Web Developer</span>    <br />
             
    </h1>
   <p className="text-xl text-zinc-900 mb-6">
                i craft immersive web experience at the intesection of desing and technology 
              </p>
 
<div className="flex flex-col md:flex-row items-center gap-4 ">

<a href="#Work" className="flex gap-2 items-center px-10 py-4 bg-black rounded-full text-slate-200 hover:text-white cursor-pointer hover:translate-y-1">View My Work<FaArrowRight /> </a>

  
<a href="#Contact" className='flex items-center gap-2 border border-slate-400 rounded-full px-6 py-4 hover:border-slate-800 transition duration-300 cursor-pointer hover:translate-y-1'>
  Contact Me
  <FaArrowRight />
</a>

</div>




           
          </div>

<div className='flex justify-center animate-[float_28s_ease-in-out_infinite]'>
  <div className='relative w-72 h-72 sm:w-80 sm:h-80 floating'>
    <div className='absolute inset-0 rounded-2xl overflow-hidden border-4 border-slate-600/30 glow'>
      <img
        className='w-full h-full object-cover'
        src={assets.profileImg}
        alt="Profile"
      />
    </div>

    <div className='absolute -bottom-6 -right-6 w-32 h-32 rounded-xl border border-slate-600/20 overflow-hidden p-3'>
      <div className='w-full h-full flex items-center justify-center'>

<div className="text-center">
  {/* <div className="text-3xl font-bold text-white">Always </div> */}
  {/* <div className="text-sm text-white">Ready to Build</div> */}
</div>



      </div>
    </div>
  </div>
</div>
    


        </div>
      </div>
    </div>
  );
}

export default Hero;
