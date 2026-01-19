import React from 'react'

const ButtonDescription = ({title,description}) => {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center mt-4 md:mt-20 gap-4 md:gap-10">
        <button className="bg-[#B9FF66] rounded-lg px-5 py-2 font-medium">
          {title}
        </button>
        <p className="text-sm md:text-base text-gray-700 max-w-3xl md:w-1/2">
          {description}
        </p>
      </div>
  )
}

export default ButtonDescription
