import React from 'react'
import { MdArrowOutward } from "react-icons/md";

const Blog = () => {
  return (
    <div className='bg-black flex md:flex-row flex-col justify-center items-center gap-10 text-white p-10 rounded-3xl md:mt-20 mt-4 pt-15 pb-15'>
        <div className='flex-1 md:border-r-2 md:border-white pr-4'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.
            <p className='text-[#b9ff66] mt-8 flex items-center gap-2'><MdArrowOutward />learn more </p>
        </div>
        <div className='flex-1 md:border-r-2 md:border-white pr-4'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.
             <p className='text-[#b9ff66] mt-8 flex items-center gap-2'><MdArrowOutward />learn more </p>
        </div>
        <div className='flex-1'>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.
             <p className='text-[#b9ff66] mt-8 flex items-center gap-2'><MdArrowOutward />learn more </p>
        </div>
      
    </div>
  )
}

export default Blog
