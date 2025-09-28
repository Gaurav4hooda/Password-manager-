import React from 'react'

const Footer = () => {
    return (
        <>

            <div className='w-full flex flex-col justify-center items-center text-white bg-slate-600'>
                <div className="logo font-bold text-2xl">
                    <span className='text-green-700'>&lt;</span>
                    Pass
                    <span className='text-green-700'>OP&gt;</span>

                </div>
                <div className='flex justify-center items-center'>
                    Created with <img className='w-6' src="/heart.png" alt="" /> by Gaurav
                </div>
            </div>
        </>
    )
}

export default Footer