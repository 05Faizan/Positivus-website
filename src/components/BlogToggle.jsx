import React, { useState } from 'react'

const BlogToggle = ({ title, description }) => {
  const [isOpen, setOpen] = useState(false)

  return (
    <div className="border-2 border-black border-b-4 rounded-3xl p-6 md:mt-10 mt-4">

      <div 
        onClick={() => setOpen(!isOpen)}
        className="flex justify-between items-center cursor-pointer"
      >
        <h2 className="text-xl font-bold">{title}</h2>

        <div className="w-8 h-8 border border-black rounded-full 
                        flex items-center justify-center font-bold bg-[#b9ff66]">
          {isOpen ? "−" : "+"}
        </div>
      </div>

      {isOpen && (
        <p className="mt-4 text-gray-700">
          {description}
        </p>
      )}

    </div>
  )
}

export default BlogToggle
