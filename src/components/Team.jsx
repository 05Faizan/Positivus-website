import React from "react";
import { FaLinkedin } from "react-icons/fa";

const Team = ({ name, role, description, img }) => {
  return (
    <div className="border-2 border-black border-b-4 flex flex-col rounded-3xl p-6 mt-4 md:mt-10">
      <div className="flex flex-row gap-6 justify-space-around">
        <div>
          <img src={img} alt="" />
        </div>
        <div>
          <h1 className="text-xl font-bold">{name}</h1>
          <p>{role}</p>
        </div>
        <div className="justify-space-between">
          <FaLinkedin className="rounded-l text-xl"/>
        </div>
      </div>
      <div className="border-t-2 border-[] mt-2 pt-2">
        {description}
      </div>
    </div>
  );
};

export default Team;
