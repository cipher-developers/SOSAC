import React from "react";
import questionImg from "../../../../assets/Dashboard/backImg.png";

const ForthSubsection = () => {
  return (
    <>
      <div className="relative w-full max-w-7xl mx-auto rounded-lg overflow-hidden shadow-lg mb-5">
        <img
          alt="A person in a green shirt planting a small tree in reddish-brown soil."
          className="w-full h-[500px] object-cover scale-110 object-bottom"
          src={questionImg}
        />
        <div className="absolute inset-0  bg-opacity-40 flex flex-col items-center justify-center text-white text-center p-4">
          <h1 className="text-4xl md:text-5xl font-[Helvetica] font-bold leading-tight">
            Change a Life with
            <span className="block mt-2">Just One Click</span>
          </h1>
          <div className="w-1/3 border-b border-blue-400 my-6" />
          <p className="text-lg md:text-xl max-w-2xl">
            100% of your donation funds direct community projects in Somalia
          </p>
        </div>
      </div>
    </>
  );
};

export default ForthSubsection;
