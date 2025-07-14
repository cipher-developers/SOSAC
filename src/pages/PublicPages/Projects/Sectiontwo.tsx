import React from "react";
import fst from "../../../assets/Projects_img/2.png";
import sec from "../../../assets/Projects_img/3.png";
import trd from "../../../assets/Projects_img/4.png";
import frt from "../../../assets/Projects_img/5.png";
import fiv from "../../../assets/Projects_img/6.png";
import six from "../../../assets/Projects_img/7.png";

const Sectiontwo = () => {
  return (
    <>
      <div>
        <header className="text-center my-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Transforming Lives Through
          </h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Direct Action in Somalia
          </h2>
          <p className="text-gray-600">
            An agricultural initiative empowering Somali farmers with
            sustainable practices.
          </p>
        </header>
      </div>
      <div className="w-[80%] mx-auto py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* Large Image: spans 2 rows */}
          <div className="relative row-span-2">
            <img
              src={fst}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>

          {/* Standard Image */}
          <div className="relative">
            <img
              src={sec}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>

          {/* Standard Image */}
          <div className="relative">
            <img
              src={trd}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>

          {/* Wide Image - spans 2 columns */}
          <div className="relative col-span-2">
            <img
              src={frt}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>

          {/* Standard Image */}
          <div className="relative">
            <img
              src={fiv}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>

          {/* Tall Image */}
          <div className="relative row-span-2">
            <img
              src={six}
              alt="..."
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 text-white  px-2 py-1 text-sm rounded">
              <p>Harvest Artists</p>
              <p>
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>{" "}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
