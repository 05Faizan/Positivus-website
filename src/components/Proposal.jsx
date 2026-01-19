import React from 'react'

const Proposal = () => {
  return (
    <div className='relative bg-gray-300 border-2 border-black rounded-3xl p-10 mt-20 flex flex-col 
    justify-center items-start text-start gap-6 flex flex-col overflow-invisible'>
      <div className='md:w-1/2 z-10'>
        <h1 className='text-2xl font-bold'>Let’s make things happen</h1>
        <p className='mt-4 text-gray-700'>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
        <button className="mt-6 bg-black text-white px-6 py-3 rounded-lg">
          Get your free proposal
        </button>
      </div>
      <div className='md:w-1/2 relative'>
        <img src="/images/Start.png" alt="" className='absolute -right-160 -top-65 w-[450px]'/>
      </div>
      
    </div>
  )
}

export default Proposal
