import React from "react";
import rightArrow from "../../../assets/Dashboard/arrow-right.png";

const Sectiontwo = () => {
  return (
    <div>
      <div className="w-[80%] m-auto mx-auto p-4">
        <div className="flex flex-col md:flex-row items-center md:items-start  w-full">
          {/* Left Side - Image */}
          <div className="w-full md:w-1/2">
            <div className="relative">
              <img
                alt="A female doctor in a red headscarf and white coat tends to a young patient"
                className="w-[80%] h-auto rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAe_QmOqJy6woYR3cLXjCmP5uuyPLF4jrCapXGDhFrt923SQrCR538jp1P1ma51xfW2Teim09BWnUCx1YduXH_S7kqmyh8zHRMPg2Y5KGzK7YnphFTXa5lHVEFoePOxMW-5Z_pk2tfUaksWnFl_OO4lFeC6UUChqQxMZpFtQPuYHyHvual4oXxlrA_vEqtjHybjXSPwG6Db_-fATLVbigk3Xe8PPhM9wP2qm2zkOzUz0tjxeVewEmbJd4iPkq-ETBgnuWVMg9itJPg"
              />
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="w-full pt-20 md:w-1/2">
            <div className="mt-6 md:mt-0 relative">
              <h1 className="text-3xl font-playfair font-bold">
                Measurable <span className="text-amber-700 italic">Change</span>
              </h1>
              <h2 className="text-3xl font-playfair font-bold italic -mt-2">
                in Somalia
              </h2>
              <button className="absolute top-0 right-0 text-gray-400">
                <span className="material-icons">chevron_right</span>
              </button>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Key Statistics
              </h3>
              <p className="text-gray-600">
                15,000+ people gained access to healthcare.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-gray-600 italic">
                "Before SOSAC's well, we walked 10km daily for water. Now, our
                children have time for school."
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Fatima, Community Leader
              </p>
            </div>

            <div className="mt-6 text-center md:text-left">
              <button className="bg-yellow-100 text-amber-800 font-semibold py-3 px-6 rounded-full inline-flex items-center">
                Support Our Work
                <span className="material-icons ml-2">
                  <img src={rightArrow} alt="" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-3xl font-playfair font-bold">
            Our <span className="text-amber-700 italic">Impact</span> in Numbers
          </h2>
        </div>
        <div className="mt-8 flex flex-wrap gap-y-8 gap-x-4 justify-center text-center">
          <div>
            <p className="text-3xl font-bold">15,000+</p>
            <p className="text-sm text-gray-600">
              People gained access to healthcare.
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold">4,200</p>
            <p className="text-sm text-gray-600">
              Children enrolled in schools built by SOSAC.
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold">18</p>
            <p className="text-sm text-gray-600">
              Clean water wells serving 10,000+...
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold">60%</p>
            <p className="text-sm text-gray-600">
              Higher crop yields for farming communities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sectiontwo;
