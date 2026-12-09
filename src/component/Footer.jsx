import React from 'react'
// import { Github, Linkedin, Twitter } from "lucide-react";
function Footer() {
  return (
 <div className='py-12 border-t border-zinc-200'>
    <div className='max-w-7xl mx-auto px-6'>
        <div className='flex flex-col md:flex-row items-center
        justify-between'>
            <div className='mb-6 md:mb-0'>
                <span className='uppercase text-2xl
                font-bold'>ROHIT - NEVAREKAR</span>
            </div>
            <div className='flex space-x-6 mb-6 md:mb-0'>
            <a href="https://github.com/rohit-2004-n"
     target="_blank"
     rel="noreferrer"
     className="text-teal-800 hover:text-teal-900 transition">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
      viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6A4.7 4.7 0 0 1 5.7 9c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.2 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1 .8 2v3c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z"/>
    </svg>
  </a>



<a
  href="https://www.linkedin.com/in/rohit-nevarekar-3225352a4/"
  target="_blank"
  rel="noopener noreferrer"
  className="text-teal-800 hover:text-teal-900 transition"
  aria-label="LinkedIn Profile"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.45 2H3.55C2.7 2 2 2.7 2 3.55v16.9c0 .85.7 1.55 1.55 1.55h16.9c.85 0 1.55-.7 1.55-1.55V3.55c0-.85-.7-1.55-1.55-1.55ZM8 19H5V9h3v10ZM6.5 7.7A1.75 1.75 0 1 1 6.5 4.2a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.9c0-1.2 0-2.7-1.65-2.7s-1.9 1.3-1.9 2.6V19h-3V9h2.9v1.4h.1c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6V19Z" />
  </svg>
</a>





            </div> 
            <div className='text-zinc-900  text-sm'> @2026 Rohit Nevarekar  all rights reserved</div>
        </div>
    </div>
</div>
  )
}

export default Footer