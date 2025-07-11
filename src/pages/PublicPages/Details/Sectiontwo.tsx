import React from "react";
import snd_img from "../../../assets/DetailsImg/2.png";
import trd_img from "../../../assets/DetailsImg/3.png";
import frt_img from "../../../assets/DetailsImg/4.png";
import fiv_img from "../../../assets/DetailsImg/5.png";
import arrow_right from "../../../assets/Dashboard/arrow-right.png";

const Sectiontwo = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Related Updates</h2>
          <a
            className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center"
            href="#"
          >
            See all
            <span className="material-icons ml-1">
              <img src={arrow_right} alt="" />
            </span>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              alt="Women celebrating around a new water well"
              className="w-full h-48 object-cover"
              src={snd_img}
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                New Water Well Inaugurated in Baidoa
              </h3>
              <p className="text-sm text-red-500 mb-1">Climate</p>
              <p className="text-xs text-gray-500">March 2025</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              alt="A healthcare worker walking towards a rural clinic"
              className="w-full h-48 object-cover"
              src={trd_img}
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                Medical Supplies Delivered to Rural Clinics
              </h3>
              <p className="text-sm text-green-500 mb-1">Health</p>
              <p className="text-xs text-gray-500">February 2025</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              alt="Children gathered in front of a newly opened school"
              className="w-full h-48 object-cover"
              src={frt_img}
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                New School Opened in Mogadishu
              </h3>
              <p className="text-sm text-blue-500 mb-1">Education</p>
              <p className="text-xs text-gray-500">January 2025</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              alt="Community members celebrating an achievement"
              className="w-full h-48 object-cover"
              src={fiv_img}
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                Community Achievements
              </h3>
              <p className="text-sm text-purple-500 mb-1">Events</p>
              <p className="text-xs text-gray-500">December 2024</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
