// import React from 'react'
import section_img from "../../../../assets/secondbg.svg";
import section_1st_img from "../../../../assets/🌿  Wild-harvested to protect Boswellia forests..svg";
import section_2nd_img from "../../../../assets/✊🏾  Fair wages for Somali harvesters..svg";
import section_3rd_img from "../../../../assets/🏺  Preserving 1,000-year-old traditions..svg";
import header_shop_arrow from "../../../../assets/east.svg";
import Group12_img from "../../../../assets/Group 12.svg";
import Group13_img from "../../../../assets/Group 13.svg";
import Group14_img from "../../../../assets/Group 14.svg";
import slider_img from "../../../../assets/sliderIndicator.svg";
import right_arrow from "../../../../assets/Group 19.svg";
import left_arrow from "../../../../assets/Group 18.svg";
import bg_leaf from "../../../../assets/bg_leaf.svg";
const SecondSubsection = () => {
  return (
    <>
      <div className="bg-[#223422] w-full h-auto relative">
        <div className="absolute top-10 left-70 w-[415px] ">
          <p className="text-[#CBAF7C] text-[20px]">ABOUT US</p>
          <p className="text-[#FFFFFF] text-[62px] w-[415px] h-100 ">
            Harvested with Respect for Earth & Community
          </p>
        </div>
        <div className="absolute top-150">
          <img src={bg_leaf} alt="" />
        </div>

        <div className="w-[80%] mx-auto flex items-center justify-center gap-10 pt-60 pb-20">
          <img src={section_img} alt="" />
          <div className="flex flex-col gap-10">
            <img src={section_1st_img} alt="" className="text-30px" />
            <img src={section_2nd_img} alt="" className="text-30px" />
            <img src={section_3rd_img} alt="" className="text-30px" />
            <button className="w-[314px] h-[40px] bg-[#CBAF7C] text-[#223422] rounded-[10px] mt-20 font-Archivo flex items-center justify-around">
              Shop Now
              <img src={header_shop_arrow} alt="" />
            </button>
          </div>
        </div>
        <div>
          <div className="bg-[#223422] h-[40vh] w-full flex flex-col items-center justify-center  px-4 text-center">
            <p className="text-[20px] font-medium  text-[#CBAF7C]">
              Testimonials
            </p>
            <p className="w-[700px] text-[46px] flex flex-col leading-tight mb-2">
              {<span className="text-[#CE9B33]">Some words</span>}
              {<span className="text-[#CBAF7C]"> from our clients</span>}
            </p>
          </div>

          <div className=" w-full h-[45vh] flex flex-col items-center justify-center relative">
            <div className="flex flex-row gap-6 -mt-40">
              <div className="w-[442px] h-[275px] border bg-[#CBAF7C] border-[#41682C4D] rounded-3xl flex flex-col items-start justify-center text-left p-4 -m-6">
                <div className="mt-4">
                  <img src={Group12_img} alt="Back Mask" />
                  <p className="text-lg font-semibold text-[#223422] px-4 text-[20px]">
                    Frankincense is woven into our rituals, medicine, and daily
                    life.
                  </p>
                  <p className="text-sm text-[#223422] px-4">
                    Sukarya Masiony -
                  </p>
                </div>
              </div>

              <div className="w-[442px] h-[275px] border bg-[#794316] border-[#41682C4D] rounded-3xl flex flex-col items-start justify-center text-left p-4 -m-6">
                <div className="mt-4">
                  <img src={Group13_img} alt="Back Mask" />
                  <p className="text-lg font-semibold text-white px-4 text-[20px]">
                    Frankincense is woven into our rituals, medicine, and daily
                    life.
                  </p>
                  <p className="text-sm text-[#BEBEBE] px-4">Sarah -</p>
                </div>
              </div>

              <div className="w-[442px] h-[275px] border bg-[#CBAF7C] border-[#41682C4D] rounded-3xl flex flex-col items-start justify-center text-left p-4 -m-6">
                <div className="mt-4">
                  <img src={Group14_img} alt="Back Mask" />
                  <p className="text-lg font-semibold text-[#223422] px-4 text-[20px]">
                    Frankincense is woven into our rituals, medicine, and daily
                    life.
                  </p>
                  <p className="text-sm text-[#223422] px-4">Michael -</p>
                </div>
              </div>
            </div>

            <div className="flex items-center w-[70%] justify-between p-10">
              <img src={right_arrow} alt="Left Arrow" />
              <img src={slider_img} alt="Slider" />
              <img src={left_arrow} alt="Right Arrow" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SecondSubsection;
