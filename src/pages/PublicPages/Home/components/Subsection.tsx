import one_image from "../../../../assets/Subsection/Pictures1.png";
import two_image from "../../../../assets/Subsection/Pictures2.png";
import three_image from "../../../../assets/Subsection/Pictures3.png";
import four_image from "../../../../assets/Subsection/Pictures4.png";
import five_image from "../../../../assets/Subsection/Pictures5.png";

import five_imagess from "./assets/Subsection/Pictures5.png";

const Sub_section = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className=" pt-6">
          <div className="flex justify-between items-start flex-wrap">
            <div className="w-full md:w-1/2 mb-6 md:mb-0">
              <h1 className="text-6xl font-bold text-gray-800">
                Featured Project
              </h1>
              <h2 className="text-6xl font-light text-gray-500">Spotlight</h2>
            </div>
            <div className="w-full md:w-1/3 md:text-left m-auto">
              <p className="text-gray-600 mb-4 max-w-md">
                An agricultural initiative empowering Somali farmers with
                sustainable practices.
              </p>
              <a
                className="inline-flex  items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-gray-700 bg-[#D5C0A9] hover:bg-gray-300 transition-colors"
                href="#"
              >
                View More
                <svg
                  aria-hidden="true"
                  className="ml-2 -mr-1 h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    fillRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          <div className="relative rounded-2xl overflow-hidden col-span-1 lg:row-span-1">
            <img
              alt="Woman selling produce at a market"
              className="w-full h-full object-cover"
              src="../../../../assets/Subsection/Pictures1.png"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold text-shadow-custom">
                Harvest Artists
              </h3>
              <p className="text-white text-sm text-shadow-custom mt-1">
                An agricultural initiative empowering Somali farmers with
                sustainable practices
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden col-span-1 lg:col-span-1 lg:row-span-2">
            <img
              alt="Blurry image of a person filling a bucket with water"
              className="w-full h-full object-cover"
              src={two_image}
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-6">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white border-opacity-30">
                  <svg
                    className="h-10 w-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-white text-2xl font-bold text-shadow-custom">
                Water for Life
              </h3>
              <p className="text-white text-sm text-shadow-custom mt-1">
                Bringing Clean Water to Drought-Affected Communities
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden col-span-1 lg:row-span-1">
            <img
              alt="Green landscape with trees in Somalia"
              className="w-full h-full object-cover"
              src={three_image}
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold text-shadow-custom">
                Green Somalia
              </h3>
              <p className="text-white text-sm text-shadow-custom mt-1">
                Combating Climate Change with Reforestation
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden col-span-1 lg:col-span-1 lg:row-span-1">
            <img
              alt="Doctor taking a patient's blood pressure"
              className="w-full h-full object-cover"
              src={four_image}
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold text-shadow-custom">
                Healthy Futures
              </h3>
              <p className="text-white text-sm text-shadow-custom mt-1">
                Strengthening Healthcare in Remote Villages
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden col-span-1 lg:row-span-1">
            <img
              alt="Close-up of a plant with berries"
              className="w-full h-full object-cover"
              src={five_image}
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold text-shadow-custom">
                Educate to Elevate
              </h3>
              <p className="text-white text-sm text-shadow-custom mt-1">
                Breaking Barriers Through Access to Quality Education
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sub_section;
