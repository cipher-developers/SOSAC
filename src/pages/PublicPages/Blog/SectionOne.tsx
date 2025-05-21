// import React from 'react'
import Topbanner from "@/assets/Blog_img/A group of Somali harvesters collecting frankincense resin from Boswellia trees in a sunlit landscape..png";
import header_top_img from "../../../assets/Ellipse 1.svg";

const SectionOne = () => {
  return (
      <>
          <div className="w-full h-[350px] relative ">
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
              <div
                className="mb-8 px-4 py-1 rounded"
                style={{
                  background: "transparent",
                  backdropFilter: "blur(24px)",
                }}
              >
                <p className="text-[14px] md:text-[18px] font-['Figtree'] font-normal text-[#D1D5DB] ">
                  Blogs
                </p>
              </div>
                <p className="text-[32px] md:text-[48px] lg:text-[64px] font-['Averia'] leading-tight">
                Explore Our <span className="text-[#CE9B33]">Blogs</span>
                </p>
              <p className=" font-['Figtree'] h-[52px] font-semibold">
                Home /{<span className="text-[#CE9B33]"> Blogs </span>}
              </p>
            </div>
          </div>
        </>
  );
};

export default SectionOne;
