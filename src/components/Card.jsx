import React from 'react'
import { FaArrowCircleRight } from "react-icons/fa";

const Card = ({title,img,bg,titleBg,titleColor}) => {
  return (
    <div className={`border-2 border-b-4 border-black rounded-3xl p-4 flex flex-row justify-between items-center gap-4 md:mt-10 mt-4 ${bg}`}>
      <div >
        <h1 className={`text-2xl extrabold ${titleBg} p-2 rounded-lg`}>{title}</h1>
        <p className={`${titleColor} flex flex-row items-center gap-2 mt-2`}><FaArrowCircleRight className='size-8'/>learn more</p>
      </div>
      <div>
        <img src={img} alt="" />
      </div>
    </div>
  )
}

export default Card
