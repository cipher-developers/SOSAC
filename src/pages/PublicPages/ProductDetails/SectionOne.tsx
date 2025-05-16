// import React from 'react'
import header_top_img from "../../../assets/Ellipse 1.svg";

import arrow_icon from "../../../assets/Blog-details_img/Group 19.png";
import fst_image from "../../../assets/p4.svg";
import bottom_top_img from "../../../assets/ProductDetails/Ellipse 2.svg";
import rating_img from "../../../assets/ProductDetails/Rating.svg";

const SectionOne = () => {
  return (
    <>
      <div className="w-full bg-[#292E25] h-[105vh] relative">
        <div>
          <img
            src={header_top_img}
            className="h-[344.73px] absolute top-[-95.73px] right-0 "
            alt=""
          />
        </div>
        <div>
          <img
            src={bottom_top_img}
            className="h-[584.73px] w-[900px] absolute top-[495.73px] left-0 "
            alt=""
          />
        </div>
        <div className="w-full pt-30">
          <div className="max-w-[1280px] mx-auto pb-5">
            <div className="flex gap-3 py-2 justify-start">
              <img src={arrow_icon} alt="" />
              <button className="text-[20px] text-white">Product Detail</button>
            </div>
          </div>

          <div className="flex relative gap-8  w-[1300px] m-auto">
            <div>
              <img
                src={fst_image}
                alt=""
                className="w-full max-w-[1280px] h-[725px] rounded-3xl "
              />
            </div>

            <div className="w-full max-w-[620px] flex flex-col gap-4 pt-8 text-white">
              <div className="flex justify-between items-center">
                <p className="text-[#CE9B33] text-[36px] uppercase tracking-wide">
                  <img src={rating_img} alt="" />
                </p>
                <p className="text-[36px] text-[#CE9B33]">$125.00</p>
              </div>

              <p className="text-[28px] md:text-[32px] text-[#CBAF7C] font-semibold leading-tight">
                Essential Oil
              </p>

              <p className="text-[16px] w-[323px] text-white/80">
                100% Wild-Harvested Frankincense from Somalia’s Boswellia
                Forests.
              </p>

              <div className="flex flex-col mt-6 gap-4">
                <div className="w-[560px] flex gap-3 text-center">
                  <p className="border w-[181px] rounded-xl p-2 text-[#CBAF7C]">
                    10ml
                  </p>
                  <p className="border w-[181px] rounded-xl p-2 text-[#CBAF7C]">
                    20ml
                  </p>
                  <p className="border w-[181px] rounded-xl p-2 text-[#CBAF7C]">
                    30ml
                  </p>
                </div>
                <div className="w-[560px] flex flex-col gap-3 text-center pt-10">
                  <p className="border w-full rounded-xl p-2 bg-[#CBAF7C] text-[#223422]">
                    Add to Cart
                  </p>
                  <p className="border w-full rounded-xl p-2 text-[#CBAF7C]">
                    Buy now
                  </p>
                </div>
                <div className="w-[560px]  flex flex-col gap-8  pt-10">
                  <div className="border-t-white/40 border-t pt-4">
                    <p className="text-[15px] text-[#D7E4DD] ">
                      Wild-Harvested in Somalia
                    </p>
                    <p className="text-[15px] text-[#D7E4DD]">
                      Premium Frankincense Essential Oil
                    </p>
                  </div>
                  <div className="border-t-white/40 border-t pt-4">
                    <p className="text-[15px] text-[#D7E4DD]">
                      Product Details
                    </p>
                    <p className="text-[15px] text-[#D7E4DD]">
                      100% Pure, 10ml
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
