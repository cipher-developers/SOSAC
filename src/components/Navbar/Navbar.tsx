import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <img src="../../assets/navbar/logoo.png" alt="SOSAC" />
          <p>SOSAC</p>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-amber-700 font-semibold" href="#">
            Home
          </a>
          <a className="text-gray-600 hover:text-amber-700" href="#">
            About
          </a>
          <a className="text-gray-600 hover:text-amber-700" href="#">
            Projects
          </a>
          <a className="text-gray-600 hover:text-amber-700" href="#">
            Support Us
          </a>
          <a className="text-gray-600 hover:text-amber-700" href="#">
            Impact
          </a>
          <a className="text-gray-600 hover:text-amber-700" href="#">
            News &amp; Updates
          </a>
        </div>
        <div className="flex items-center">
          <button className="bg-white border border-black text-black font-semibold py-2 px-6 rounded-full hover:bg-gray-100 transition duration-300">
            Contact Us
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
