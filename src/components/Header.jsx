import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  return (
    <header>
      <div className="flex justify-between items-center p-4">
        <div>
          {!isMenuOpen && (
            <img src="/public/images/Logo.png" alt="Logo" className="w-36" />
          )}
        </div>
        <div>
          <div className="hidden md:flex space-x-10">
            <a href="#" className="text-gray-700 hover:text-black">
              About us
            </a>
            <a href="#" className="text-gray-700 hover:text-black">
              Services
            </a>
            <a href="#" className="text-gray-700 hover:text-black">
              Use Cases
            </a>
            <a href="#" className="text-gray-700 hover:text-black">
              Pricing
            </a>
            <a href="#" className="text-gray-700 hover:text-black">
              Blog
            </a>
          </div>
        </div>
        <div className="hidden md:block">
          <button className="border-1 border-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition duration-300">
            Request a quote
          </button>
        </div>
        {!isMenuOpen && (
          <button className="md:hidden" onClick={() => setMenuOpen(true)}>
            ☰
          </button>
        )}
        <div
          className={`p-8 fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 
        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <button
            className="absolute top-4 right-4 text-3xl"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
          <div className="md:hidden">
            <nav className="flex flex-col space-y-4 mt-4">
              <a href="#" className="text-gray-700 hover:text-black">
                About us
              </a>
              <a href="#" className="text-gray-700 hover:text-black">
                Services
              </a>
              <a href="#" className="text-gray-700 hover:text-black">
                Use Cases
              </a>
              <a href="#" className="text-gray-700 hover:text-black">
                Pricing
              </a>
              <a href="#" className="text-gray-700 hover:text-black">
                Blog
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
