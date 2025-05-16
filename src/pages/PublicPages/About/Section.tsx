// import React from 'react'
import Topbanner from "../../../assets/About_img/TopBanner.svg";
import header_top_img from "../../../assets/Ellipse 1.svg";

const Section = () => {
  return (
    <>
      <div className="w-full h-[350px] relative">
        <div className="bg-[#223422] w-full h-[120px]"></div>
        <div>
          <img
            src={header_top_img}
            className="h-[344.73px]  absolute top-[-95.73px] right-0 "
            alt=""
          />
        </div>
        <img
          src={Topbanner}
          alt=""
          className="w-full object-cover h-[350px]"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white top-60 text-center">
          <p className="text-[18px] bg-[#323232] font-bold mb-2">ABOUT US</p>
          <p className="text-[64px] w-[944px] font-semibold ">
            Rooted in {<span className="text-[#CE9B33]">Somalia </span>}, Shared
            with the World
          </p>
          <p className="w-[747px]  h-[52px]">
            Frankincense has played a vital role in Somali history, from trade
            routes to rituals and medicine. For generations, our families have
            whispered prayers over these trees.
          </p>
        </div>
      </div>
    </>
  );
};

export default Section;
