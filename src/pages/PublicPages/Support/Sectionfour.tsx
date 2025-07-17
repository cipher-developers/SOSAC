import React from "react";
import fst from "../../../assets/Support_img/5.png";
import sec from "../../../assets/Support_img/7.png";
import trd from "../../../assets/Support_img/5.png";
import frt from "../../../assets/Support_img/6.png";
import fiv from "../../../assets/Support_img/8.png";
import six from "../../../assets/Support_img/5.png";
import sev from "../../../assets/Support_img/4.png";
import eig from "../../../assets/Support_img/7.png";
import nin from "../../../assets/Support_img/4.png";
import rightArrow from "../../../assets/Dashboard/arrow-right.png";

const Sectionfour = () => {
  return (
    <div>
      <div className="w-[80%] m-auto mx-auto">
        <div className="pt-12 pb-8 px-4 text-center flex flex-col items-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Project Sponsorship
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Directly fund a specific initiative (e.g., a well, school, or
            clinic).
          </p>
          <button className="mt-6 w-[20%] flex gap-5 justify-center bg-amber-200 text-amber-800 text-sm font-semibold py-2 px-4 rounded-full shadow-md hover:bg-amber-300 transition duration-300">
            Browse Projects
            <img src={rightArrow} alt="" />
          </button>
        </div>
        <div className="px-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            How your <span className="text-amber-500">Support</span> is Used
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <div className="aspect-square">
              <img
                alt="Children gathering water from a fountain"
                className="w-full h-full object-cover rounded-lg"
                src={fst}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Boy pouring water from a bottle for other children"
                className="w-full h-full object-cover rounded-lg"
                src={sec}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children playing in a colorful classroom"
                className="w-full h-full object-cover rounded-lg"
                src={trd}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children playing with blocks in a classroom"
                className="w-full h-full object-cover rounded-lg"
                src={frt}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children drinking water from a tap"
                className="w-full h-full object-cover rounded-lg"
                src={fiv}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="People gardening on a sunny day"
                className="w-full h-full object-cover rounded-lg"
                src={six}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children happily gathering around a water source"
                className="w-full h-full object-cover rounded-lg"
                src={sev}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children in a classroom setting"
                className="w-full h-full object-cover rounded-lg"
                src={eig}
              />
            </div>
            <div className="aspect-square">
              <img
                alt="Children playing by a waterfall"
                className="w-full h-full object-cover rounded-lg"
                src={nin}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sectionfour;
