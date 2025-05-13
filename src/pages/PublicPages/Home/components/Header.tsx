// import React from "react";
import header_background from "../../../../assets/original-77d6c660206671b2e363fe89af087225.svg";
import header_top_img from "../../../../assets/Ellipse 1.svg";
import header_end_img from "../../../../assets/vegan.svg";
import header_shop_arrow from "../../../../assets/east.svg";

const Header = () => {
  return (
    <>
      <div className="w-full  relative bg-[#1f2c1d] ">
        <img
          src={header_background}
          className="w-[840.81px] h-[1016.53px] "
          alt=""
        />
        <div className="w-[824px]  absolute top-[353px] left-[551px]">
          <div>
            <p className="font-Serif  text-[66px]  leading-[1] text-[#fff]">
              Ancient Purity, Modern Wellness – Frankincense from the Heart of
              Somalia
            </p>
            <p className="font-figtree text-[32px] font-normal leading-[1] text-[#fff] mt-3">
              Ethically Harvested. Sustainably Crafted.
            </p>
          </div>
          <div>
            <button className="w-[217px] h-[40px] bg-[#CE9B33] text-[#223422] rounded-[10px] mt-10    font-Archivo top-[16px] flex items-center justify-around">
              Shop Now
              <img src={header_shop_arrow} alt="" />
            </button>
          </div>
        </div>
        <div>
          <div>
            <img
              src={header_top_img}
              className="h-[344.73px] absolute top-[-95.73px] right-0 "
              alt=""
            />
          </div>
          <div>
            <img
              src={header_end_img}
              className="w-[401px] h-[401px] absolute bottom-0 right-0 "
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
