import React from "react";
import success from "../../../assets/About_img/success.png";
import { Link } from "react-router-dom";
const Successfull = () => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition duration-300 ease-in-out">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full relative flex flex-col items-center text-center">
          <button className="mb-4 cursor-pointer text-gray-600 rounded-lg p-2">
            <img src={success} alt="success" className="mx-auto" />
          </button>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Thank You for Your Support
          </h1>

          <p className="text-gray-600 mb-8 max-w-md">
            We deeply appreciate your kindness. Your donation fuels meaningful
            progress and gives hope to those who need it most.
          </p>

          <Link
            to={"/"}
            className="w-full bg-[#997455] text-white font-bold py-4 px-4 rounded-full transition duration-300 flex items-center justify-center"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </>
  );
};

export default Successfull;
