import React from 'react'

const HeroSection = () => {
  return (
    <div className='flex md:mt-20 mt-10 md:flex-row flex-col gap-10'>
      <div className='flex-1 flex flex-col justify-top items-start space-y-6'>
        <h1 className='md:text-6xl text-4xl font-bold '>Navigating the<br/> digital landscape <br/>for success</h1>
        <p className='md:w-100'>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
        <button className="px-4 py-2 rounded-lg hover:bg-black hover:text-white transition duration-300 bg-black text-white">
            Book a consultation
          </button>
      </div>
      <div className='flex-1'>
        <img src="/public/images/heroSection.png" alt="" className='w-auto object-contain'/>
      </div>
    </div>
  )
}

export default HeroSection
