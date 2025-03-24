import React, { useState } from "react";
import { images } from "../../images";

const AuthPreview = () => {
  const imageList: any = [images.AuthImage, images.AuthImage1];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageList.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + imageList.length) % imageList.length
    );
  };

  return (
    <div className="relative flex w-full flex-col items-center justify-center p-8">
      {/* Background dots/particles */}

      <div className="z-10 w-full max-w-xl space-y-6">
        {/* User Profile Card */}
        <div className="rounded-xl h-[90%]  p-4">
          {" "}
          <img
            src={imageList[currentIndex]}
            alt="Auth Preview"
            className="w-[90%] h-[90%] rounded-lg"
          />
        </div>

        {/* Marketing Text */}
        <div className="space-y-3 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Say Alo to AI</h2>
          <p className="text-md  text-gray-1">
            Automate your calls, emails, and appointment scheduling with the
            industry-leading AI, offering unparalleled human-like interactions.
          </p>

          <div className="flex justify-center gap-2 pt-4">
            <button
              onClick={handleNext}
              className="rounded-full cursor-pointer bg-white p-2 shadow-md"
            >
              {/* <ChevronLeft className="h-4 w-4" /> */}
              {<images.LeftArrow className="w-[1.2rem] h-[1.2rem]" />}
            </button>
            <button
              onClick={handlePrev}
              className="rounded-full cursor-pointer bg-white p-2 shadow-md"
            >
              {/* <ChevronRight className="h-4 w-4" /> */}
              {<images.RIghtArrow className="w-[1.2rem] h-[1.2rem]" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPreview;
