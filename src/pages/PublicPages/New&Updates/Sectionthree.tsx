import React from "react";
import fst_img from "../../../assets/DetailsImg/1.png";
import sec_img from "../../../assets/DetailsImg/2.png";
import trd_img from "../../../assets/DetailsImg/3.png";
import frt_img from "../../../assets/DetailsImg/4.png";
import fiv_img from "../../../assets/DetailsImg/5.png";
import six_img from "../../../assets/DetailsImg/6.png";
import sev_img from "../../../assets/DetailsImg/7.png";
import eig_img from "../../../assets/DetailsImg/8.png";

const Sectionthree = () => {
  return (
    <>
      <div className="p-4 md:p-8 w-[80%] m-auto ">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Recent Updates
        </h1>
        <div className="relative md:pl-8 sm:pl-0">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 " />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="mb-8 ">
              <img
                alt="Group of women celebrating around a new water well"
                className="w-full h-48  object-cover rounded-lg mb-4 shadow-md"
                src={fst_img}
              />
              <h2 className="font-bold text-lg text-gray-800 mb-1">
                New Water Well Inaugurated in Baidoa
              </h2>
              <p className="text-sm text-[#997455] font-medium">Climate</p>
              <p className="text-xs text-gray-500 mt-1">March 2025</p>
            </div>
            <div className="mb-8">
              <img
                alt="Female medical professional walking towards a rural clinic"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={sec_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                Medical Supplies Delivered to Rural Clinics
              </h2>
              <p className="text-sm text-[#997455] font-medium">Health</p>
              <p className="text-xs text-gray-500 mt-1">February 2025</p>
            </div>
            <div className="mb-8">
              <img
                alt="Children gathered in front of a colorful new school building"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={trd_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                New School Opened in Mogadishu
              </h2>
              <p className="text-sm text-[#997455] font-medium">Education</p>
              <p className="text-xs text-gray-500 mt-1">January 2025</p>
            </div>
            <div className="mb-8">
              <img
                alt="Group of people celebrating at a community gathering with colorful decorations"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={frt_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                Community Gathering Celebrates Achievements
              </h2>
              <p className="text-sm text-[#997455] font-medium">Events</p>
              <p className="text-xs text-gray-500 mt-1">December 2024</p>
            </div>
            <div className="mb-8">
              <img
                alt="Farmers examining drought-resistant seeds in their hands"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={fiv_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                Drought-Resistant Seeds Distributed
              </h2>
              <p className="text-sm text-[#997455] font-medium">Agriculture</p>
              <p className="text-xs text-gray-500 mt-1">November 2024</p>
            </div>
            <div className="mb-8">
              <img
                alt="A young girl receiving a vaccination from a healthcare worker"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={six_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                Vaccination Drive Reaches Thousands
              </h2>
              <p className="text-sm text-#997455 font-medium">Health</p>
              <p className="text-xs text-gray-500 mt-1">October 2024</p>
            </div>
            <div className="mb-8">
              <img
                alt="Workers in safety gear installing solar panels in a village"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={sev_img}
              />
              <h2 className="font-[Helvetica] text-lg text-gray-800 mb-1">
                Solar Panels Installed in Villages
              </h2>
              <p className="text-sm text-#997455 font-medium">Climate</p>
              <p className="text-xs text-gray-500 mt-1">September 2024</p>
            </div>
            <div className="mb-8">
              <img
                alt="A group of teachers in a workshop, collaborating around a table"
                className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                src={eig_img}
              />
              <h2 className=" text-lg font-[Helvetica] text-gray-800 mb-1">
                Teacher Training Workshops Launched
              </h2>
              <p className="text-sm text-[#997455] font-medium">Education</p>
              <p className="text-xs text-gray-500 mt-1">August 2024</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectionthree;
