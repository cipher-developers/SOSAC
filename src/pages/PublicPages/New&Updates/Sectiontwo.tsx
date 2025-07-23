import React from "react";
import frt_img from "../../../assets/DetailsImg/1.png"; // Adjust the path as necessary
import click_img from "../../../assets/DetailsImg/clickarrow.png";

const Sectiontwo = () => {
  return (
    <>
      <div className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full">
          {/* Left Side */}
          <div className="md:col-span-2 flex flex-col h-full">
            <img
              alt="Farmers harvesting crops in a field"
              className="w-full h-110 object-cover rounded-lg mb-6"
              src={frt_img}
            />
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Harvest-Artists Project Boosts Crop Yields by 60%
            </h1>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span>Agriculture</span>
              <span className="mx-2">•</span>
              <span>January 2025</span>
            </div>
          </div>

          {/* Right Side */}
          <div className="md:col-span-1 flex flex-col h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Suggested Articles
            </h2>
            <ul className="space-y-6 flex-grow">
              {[
                ["Impact of Clean Water Projects", "1,200 views"],
                ["Education for All: New Schools", "980 views"],
                ["Health Initiatives in Rural Areas", "750 views"],
                ["Agricultural Innovations", "670 views"],
                ["Climate Resilience Workshops", "450 views"],
              ].map(([title, views], index) => (
                <li key={index}>
                  <a
                    className="flex items-center justify-between group"
                    href="#"
                  >
                    <div>
                      <p className="text-xs text-[#997455]">Article</p>
                      <h3 className="font-[Helvetica] text-gray-800">
                        {title}
                      </h3>
                      <p className="text-xs text-gray-500">{views}</p>
                    </div>
                    <span className="material-icons text-gray-400 group-hover:text-gray-600">
                      <img src={click_img} alt="" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
