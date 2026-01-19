import React from "react";
import '/src/components/scroll.css';

const BrandLogo = () => {
  const logos = [
    "/images/brand1.png",
    "/images/brand2.png",
    "/images/brand3.png",
    "/images/brand4.png",
    "/images/brand5.png",
    "/images/brand6.png",
  ];

  return (
    <>
      <div className="w-full overflow-hidden py-6">
        <div className="scroll-track flex w-max">
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="brand"
              className="h-12 md:h-16 mx-6 md:mx-10 object-contain"
            />
          ))}
        </div>
      </div>

      
    </>
  );
};

export default BrandLogo;
