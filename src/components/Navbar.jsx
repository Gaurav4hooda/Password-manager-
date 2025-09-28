import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-600 text-white'>
        <div className=' mx-auto max-w-4xl flex justify-between items-center md:px-4 h-14'>
        <div className="logo font-bold text-xl md:text-2xl">
            <span className='text-green-700'>&lt;</span>
            Pass
            <span className='text-green-700'>OP&gt;</span>

            </div>
        <ul>
            <li className='flex gap-1 md:gap-4'>
                <a className='hover:font-bold mx-1' href="/">Home</a>
                <a className='hover:font-bold mx-1' href="/">About</a>
                <a className='hover:font-bold mx-1' href="/">Contact Us</a>
            </li>
        </ul>
        <button className='hover:bg-green-800 ring-1 ring-white cursor-pointer text-white text-sm flex my-1 md:my-4 bg-green-700 rounded-full justify-center items-center'>
          <img className='invert w-5 md:w-8 p-1' src="/github.svg" alt="" /> 
          <span className='md:font-bold font-normal px-1 md:px-2'>GitHub</span>
        </button>
        </div>
    </nav>
  )
}

export default Navbar