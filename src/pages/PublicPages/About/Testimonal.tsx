// import React from 'react'

import Group12_img from "../../../assets/Group 12.svg";
import Group13_img from "../../../assets/Group 13.svg";
import Group14_img from "../../../assets/Group 14.svg";
import slider_img from "../../../assets/sliderIndicator.svg";
import right_arrow from "../../../assets/Group 19.svg";
import left_arrow from "../../../assets/Group 18.svg";
import bg_leaf from "../../../assets/bg_leaf.svg";
const Testmonial = () => {
  return (
    <>
      <div className="bg-[#223422] w-full h-auto relative">
        <div className="absolute ">
          <img src={bg_leaf} alt="" />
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

export default Testmonial;
