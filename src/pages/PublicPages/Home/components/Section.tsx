// import React from 'react'
import product_1 from "../../../../assets/p1.svg";
import product_2 from "../../../../assets/p2.svg";
import product_3 from "../../../../assets/p3.svg";
import header_shop_arrow from "../../../../assets/east.svg";
import corner_img from "../../../../assets/Asterisk 2.svg";

const Section = () => {
  return (
    <>
      <div className="w-full  bg-[#CBAF7C] left-[-1px] rounded-tl-[80px] rounded-tr-[80px]">
        <div className="w-[60%]  mx-auto  flex flex-col  justify-center py-30">
          <p className="text-Libre font-bold items-center flex justify-center text-[46px] leading-[100%]">
            Featured Products
          </p>

          <div className="flex items-center gap-[20px] mt-[35px]  justify-between ">
            <div className="w-[404px] h-[380px] bg-white rounded-2xl">
              <img src={product_1} alt="" />
              <div>
                <p className="font-['Figtree'] font-bold text-[24px] leading-[100%] tracking-[0%] text-center mt-[20px]">
                  Lubaan Resin Tears
                </p>
              </div>
            </div>
            <div className="w-[404px] h-[380px] bg-white rounded-2xl">
              <img src={product_2} alt="" />
              <p className="font-['Figtree'] font-bold text-[24px] leading-[100%] tracking-[0%] text-center mt-[20px]">
                All-Natural Oil
              </p>
            </div>
            <div className="w-[404px] h-[380px] bg-white rounded-2xl">
              <img src={product_3} alt="" />
              <p className="font-['Figtree'] font-bold text-[24px] leading-[100%] tracking-[0%] text-center mt-[20px]">
                Lubaan Skincare Cream
              </p>
            </div>
          </div>
          <div className="mt-[40px]  w-[1000px] item-center ">
            <p className="font-['Figtree'] font-medium text-[50px] leading-[100%] tracking-[0%] text-[#292E25]">
              For generations, our community has{" "}
              {<span className="text-[#794316]">harvested frankincense </span>}
              with reverence. Discover the story behind
              {<span className="text-[#794316]"> Lubaan Roots </span>}.
            </p>
          </div>
          <div>
            <button className="w-[217px] h-[40px] bg-[#794316] text-[#CBAF7C] rounded-[10px] mt-10 border border-solid  font-Archivo top-[16px] flex items-center justify-around">
              Explore More
              <img src={header_shop_arrow} alt="" />
            </button>
          </div>
          <div className=" h-[488px] absolute bottom-0 right-0 rotate-[1.13deg]">
            <img
              src={corner_img}
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Section;
