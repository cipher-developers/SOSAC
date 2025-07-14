import React from "react";
import logoImg from "../../assets/navbar/logoo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <img src={logoImg} alt="SOSAC" />
          <p>SOSAC</p>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-amber-700 font-semibold" href="#">
            Home
          </a>
          <Link className="text-gray-600 hover:text-amber-700" to="about">
            About
          </Link>
          <Link className="text-gray-600 hover:text-amber-700" to="project">
            Projects
          </Link>
          <Link className="text-gray-600 hover:text-amber-700" to="support">
            Support Us
          </Link>
          <Link className="text-gray-600 hover:text-amber-700" to="impact">
            Impact
          </Link>
          <Link className="text-gray-600 hover:text-amber-700" to="newsupdates">
            News &amp; Updates
          </Link>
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
