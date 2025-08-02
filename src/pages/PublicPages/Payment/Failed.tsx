import React from "react";
import cancel from "../../../assets/About_img/cancel.png";
import { Link } from "react-router-dom";

const Failed = () => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition duration-300 ease-in-out">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full relative flex flex-col items-center text-center">
          <button className="mb-4 cursor-pointer text-gray-600 rounded-lg p-2">
            <img src={cancel} alt="success" className="mx-auto" />
          </button>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Payment Failed
          </h1>

          <p className="text-gray-600 mb-8 max-w-md">
            Square encountered an unexpected error. Please try again or contact
            support it the problem continues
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

export default Failed;
