import React from "react";
import right_arrow from "../../../assets/Dashboard/arrow-right.png";
import fst from "../../../assets/Project_img/3.png";
import sec from "../../../assets/Project_img/4.png";
import dot_img from "../../../assets/Project_img/dot.png";
const Sectiontwo = () => {
  return (
    <>
      <div className="container mx-auto p-6">
        <div className="bg-white  overflow-hidden mb-8">
          <div className="md:flex md:flex-row-reverse">
            <div className="md:w-1/2">
              <img
                alt="Dry cracked riverbed stretching into the distance"
                className="w-full h-full object-cover rounded-3xl shadow-lg"
                src={fst}
              />
            </div>
            <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Critical Need
              </h2>
              <p className="text-gray-600 mb-6">
                The Need: Data on water scarcity in Somalia, including UN
                statistics and drought maps, highlight the urgent need for clean
                water solutions.
              </p>
              <a
                className="inline-flex items-center justify-center w-[300px] px-6 py-3 bg-[#D5C0A9] text-gray-800 font-medium rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
                href="#"
              >
                Donate Now
                <span className="material-icons ml-2">
                  <img src={right_arrow} alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="bg-white  overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                alt="Hands cupped under a spigot catching clean water pouring into an orange bucket"
                className="w-full h-full object-cover rounded-3xl shadow-lg"
                src={sec}
              />
            </div>
            <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Our Solution
              </h2>
              <p className="text-gray-600 mb-6">
                Our Solution: We provide technical details on well depth,
                purification methods, and community training in hygiene and
                maintenance.
              </p>
              <a
                className="inline-flex items-center w-[300px] justify-center px-6 py-3 bg-[#D5C0A9] text-gray-800 font-medium rounded-full  shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
                href="#"
              >
                Contact Us
                <span className="material-icons ml-2">
                  <img src={right_arrow} alt="" />
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Wells Built</p>
              <span className="material-icons text-gray-400">
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">12</p>
            <p className="text-sm text-[#997455]">+20%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Beneficiaries</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">5,000+</p>
            <p className="text-sm text-[#997455]">+30%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Regions Served</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">3</p>
            <p className="text-sm text-[#997455]">+50%</p>
          </div>
          <div className="bg-[#99745512] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-gray-500">Project Duration</p>
              <span className="material-icons text-gray-400">
                {" "}
                <img src={dot_img} alt="" />
              </span>
            </div>
            <p className="text-4xl font-bold text-gray-800">2021–Present</p>
            <p className="text-sm text-[#997455]">+100%</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
