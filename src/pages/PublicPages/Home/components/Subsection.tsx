// import React from "react";

import fst_image from "../../../../assets/p4.svg";
import snd_image from "../../../../assets/p5.svg";
import trd_image from "../../../../assets/p6.svg";
import frth_image from "../../../../assets/p7.svg";
import rating from "../../../../assets/Rating.svg";
import ratingno from "../../../../assets/number 4.svg";
import header_shop_arrow from "../../../../assets/east.svg";
import banner_img from "../../../../assets/Banner.svg";

const Sub_section = () => {
  return (
    <>
      <div className="bg-[#223422] w-full h-auto ">
        <div className="w-[80%] h-full   flex flex-col items-center justify-center  mx-auto pt-[40px] ">
          <div className="w-[479px] h-[110px]  ">
            <p className="text-center text-[20px] text-[#CBAF7C]">PRODUCTS</p>
            <p className="text-[36px] text-center text-[#CBAF7C]">
              Premium
              {
                <span className="text-[#CE9B33] font-Averia Serif Libre">
                  Frankincense Essential Oil
                </span>
              }
            </p>
          </div>
          <div className="flex items-center gap-[20px] mt-[35px]  justify-between w-[90%] pt-20">
            <div className="relative">
              <img className="w-[309px] h-[400px]" src={fst_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img className="w-[309px] h-[400px]" src={snd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img className="w-[309px] h-[400px]" src={trd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img className="w-[309px] h-[400px]" src={frth_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <button className=" w-[217px] h-[40px] bg-[#CBAF7C] text-[#223422] rounded-[10px] mt-40  font-Archivo top-[16px] flex items-center justify-around">
              Shop Now
              <img src={header_shop_arrow} alt="" />
            </button>
          </div>
          <div className="mt-[30px] flex items-center   w-[90%]  py-20">
            <div className="flex items-center justify-around ">
              <img src={banner_img} alt="" />

              <div className="bg-[#CBAF7C] h-[430px] pl-6 pr-6 rounded-lg flex flex-col justify-center gap-y-6">
                <p className="text-[58px] w-[548px] font-['Averia_Serif_Libre'] leading-tight">
                  Rooted in
                  {<span className="text-[#794316]"> Somali Tradition </span>}
                </p>
                <p className="text-[22px] text-[#223422]">
                  For centuries, Somali harvesters have carefully collected
                  frankincense resin using methods passed down through
                  generations. This sacred tradition is at the heart of Lubaan
                  Roots.
                </p>
                <button className="w-[217px] h-[40px] bg-[#794316] text-[#CBAF7C] rounded-[10px] font-['Archivo'] flex items-center justify-center gap-2 ">
                  Explore Our Oil
                  <img src={header_shop_arrow} alt="" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sub_section;
