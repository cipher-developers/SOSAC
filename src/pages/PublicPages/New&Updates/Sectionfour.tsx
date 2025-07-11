import React from "react";

const Sectionfour = () => {
  return (
    <>
      <div className="w-full mx-auto">
        <div className="text-center py-8">
          <h1 className="text-3xl font-light text-gray-800">
            This Month's{" "}
            <span className="font-normal text-amber-800">Impact</span>
          </h1>
        </div>
        <div className="bg-[#F2EDE9] py-10">
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-gray-800">3</p>
              <p className="text-sm text-gray-600 mt-2">
                new projects launched
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-800">2,100</p>
              <p className="text-sm text-gray-600 mt-2">
                patients served at mobile clinics
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-800">12</p>
              <p className="text-sm text-gray-600 mt-2">
                donor visits to field sites
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-800">85%</p>
              <p className="text-sm text-gray-600 mt-2">
                funding goals achieved
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectionfour;
