// import React from 'react'
import header_shop_arrow from "../../../../assets/east.svg";
import blog_1 from "../../../../assets/blog_1.svg";
import blog_2 from "../../../../assets/blog_2.svg";
import blog_3 from "../../../../assets/blog_3.svg";
import group_24 from "../../../../assets/Group 2441.svg";

const ThirdSubsection = () => {
  return (
    <>
      <div className="bg-[#CBAF7C] w-full py-16 flex flex-col items-center">
        {/* Top Text Section */}
        <div className="text-center mb-10">
          <p className=" text-[20px] font-bold text-[#223422]">Blogs</p>
          <p className="text-[46px] text-[#794316]">Related Topics</p>
        </div>

        {/* Blog Cards */}
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          <div className="w-[486px]   overflow-hidden p-4">
            <img src={blog_1} alt="" />
            <h2 className="text-[24px] text-[#292E25] ">
              5 Reasons to Switch to Natural Skincare{" "}
            </h2>
            <p className="#292E25 text-[18px]">
              Lubaan oil is my daily ritual – a drop on my wrists feels like a
              prayer to my Somali ancestors.{" "}
            </p>
          </div>
          <div className="w-[486px]  overflow-hidden p-4">
            <img src={blog_2} alt="" />
            <h2 className="text-[24px] text-[#292E25]">
              The Man's Guide to Preventing Premature Aging{" "}
            </h2>
            <p className="#292E25 text-[18px]">
              I use Lubaan oil every morning—it grounds me.{" "}
            </p>
          </div>
          <div className="w-[486px]  overflow-hidden p-4">
            <img src={blog_3} alt="" />
            <h2 className="text-[24px] text-[#292E25]">
              How to Build a Sustainable Grooming Routine{" "}
            </h2>
            <p className="#292E25 text-[18px]">
              My anxiety melts away with Lubaan’s earthy aroma. It’s like
              therapy in a bottle.{" "}
            </p>
          </div>
        </div>

        {/* Image Below Cards */}
        <div className="mb-10">
          <img src={group_24} alt="" />
        </div>

        {/* Button */}
        <button className="w-[217px] h-[40px] bg-[#794316] text-[#CBAF7C] rounded-[10px] font-Archivo flex items-center justify-center gap-2 border border-[#223422]">
          Shop Now
          <img src={header_shop_arrow} alt="" />
        </button>
      </div>
    </>
  );
};

export default ThirdSubsection;
