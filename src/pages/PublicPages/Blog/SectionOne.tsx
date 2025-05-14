// import React from 'react'
import Topbanner from "../../../assets/Blog_img/banner.png";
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
        <img src={Topbanner} alt="" className="w-full object-fit h-[350px]" />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white top-60 text-center">
          <p className="text-[18px] bg-[#323232] font-bold mb-2 p-6 backdrop-blur-xl rounded-2xl !text-2xl">
            BLOGS
          </p>
          <p className="text-[64px] w-[944px] font-semibold ">
            Explore Our {<span className="text-[#CE9B33]"> Blog </span>}
          </p>
          <p className="w-[747px]  h-[52px] text-[18px]">
            Home /{<span className="text-[#CE9B33] "> Blog </span>}
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
