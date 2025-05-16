// import React from 'react'
import Topbanner from "../../../assets/FAQ/faqBanner.png";
import header_top_img from "../../../assets/Ellipse 1.svg";

const SectionOne = () => {
  return (
    <>
      <div className="w-full h-[350px] relative">
        <div className="bg-[#223422] w-full h-[120px]"></div>
        <div>
          <img
            src={header_top_img}
            className="h-[344.73px] absolute top-[-95.73px] right-0 "
            alt=""
          />
        </div>
        <img src={Topbanner} alt="" className="w-full object-cover h-[350px]" />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white top-60 text-center">
          <p className="text-[18px]  font-bold mb-2 p-4 text-white/60 backdrop-blur-2xl">
            FAQ’s
          </p>
          <p className="text-[64px] w-[944px] font-semibold ">
            Frequently Asked{" "}
            {<span className="text-[#CE9B33]"> Questions </span>}
          </p>
          <p className="w-[747px]  h-[52px]">
            Home /{<span className="text-[#CE9B33]"> FAQ’s </span>}
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
