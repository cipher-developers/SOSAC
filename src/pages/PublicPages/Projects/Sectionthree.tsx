import React from "react";
import fst from "../../../assets/Projects_img/7.png";
import sec from "../../../assets/Projects_img/8.png";
import trd from "../../../assets/Projects_img/10.png";
import frt from "../../../assets/Projects_img/11.png";
import fiv from "../../../assets/Projects_img/6.png";

const Sectionthree = () => {
  return (
    <>
      <div className="container mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            Sector <span className="font-normal text-gray-500">Breakdown</span>
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="text-center">
            <img
              alt="A healthcare worker in blue scrubs and a face mask is handling medical equipment."
              className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              src={fst}
            />
            <h2 className="text-lg font-semibold text-gray-700">Health</h2>
          </div>
          <div className="text-center">
            <img
              alt="A group of smiling schoolchildren in uniforms are looking at the camera."
              className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              src={sec}
            />
            <h2 className="text-lg font-semibold text-gray-700">Education</h2>
          </div>
          <div className="text-center">
            <img
              alt="A person's hands are tending to a young green plant in the soil."
              className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              src={trd}
            />
            <h2 className="text-lg font-semibold text-gray-700">Agriculture</h2>
          </div>
          <div className="text-center">
            <img
              alt="A person with a hat and a walking stick walks across a dry, cracked landscape under a cloudy sky."
              className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              src={frt}
            />
            <h2 className="text-lg font-semibold text-gray-700">Climate</h2>
          </div>
          <div className="text-center">
            <img
              alt="Two women are working with buckets of water outdoors."
              className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              src={fiv}
            />
            <h2 className="text-lg font-semibold text-gray-700">
              Water Access
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectionthree;
