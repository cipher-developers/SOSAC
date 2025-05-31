import section_img from "@/assets/Secondbg1.png";
import header_shop_arrow from "@/assets/About_img/east (2).svg";

import bg_leaf from "../../../../assets/bg_leaf.svg";

import Testimonal from "./Testimonial";
import { Link } from "react-router-dom";

const SecondSubsection = () => {
  return (
    <>
      <div className="bg-[#292E25] mx-auto w-full h-auto relative overflow-hidden">
        {/* About Us Section */}
        <div className="absolute top-6 left-4 sm:top-10 sm:left-10 md:left-20 w-[90vw]  z-10">
          <p className="text-[#CBAF7C] text-[4vw] sm:text-[20px] font-[400] font-['Figtree']">
            ABOUT US
          </p>
          <p className="text-[#FFFFFF] text-[8vw] sm:text-[38px] md:text-[48px] lg:text-[72px] font-['Averia'] font-[400] w-full  leading-tight">
            Harvested <br /> with Respect <br /> for Earth & <br />
            Community
          </p>
        </div>
        <div className="absolute top-[120px] left-0 w-[180px] opacity-40 z-0">
          <img src={bg_leaf} alt="" className="w-full" />
        </div>

        {/* Main Section */}
        <div className="w-[96%] sm:w-[90%] mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-10 pt-[120px] sm:pt-60 pb-10 sm:pb-20">
          <img
            src={section_img}
            alt=""
            className="w-[90vw] max-w-[350px] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[520px]"
          />
          <div className="flex flex-col gap-6 sm:gap-10 w-full max-w-[420px]">
            <div className="flex flex-row justify-start items-start gap-2 text-white text-[4.2vw] sm:text-[20px] md:text-[22px] lg:text-[30px] font-[400] font-['Figtree']">
              <span className="text-[28px]" role="img" aria-label="leaf">
                🌿
              </span>
              <p className="m-0 text-[#DDDDDD]">
                Wild-harvested to protect Boswellia forests.
              </p>
            </div>
            <div className="flex flex-row justify-start items-start gap-2 text-white text-[4.2vw] sm:text-[20px] md:text-[22px] lg:text-[30px] font-[400] font-['Figtree']">
              <span className="text-[28px]" role="img" aria-label="leaf">
                ✊🏾
              </span>
              <p className="m-0 text-[#DDDDDD]">
                Fair wages for Somali harvesters.
              </p>
            </div>

            <div className="flex flex-row justify-start items-start gap-2 text-white text-[4.2vw] sm:text-[20px] md:text-[22px] lg:text-[30px] font-[400] font-['Figtree']">
              <span className="text-[28px]" role="img" aria-label="leaf">
                🏺
              </span>
              <p className="m-0 text-[#DDDDDD]">
                Preserving 1,000-year-old traditions.
              </p>
            </div>
            <Link to="/about">
              <button className="w-full md:w-[80%] lg:w-[100%] py-5 h-[40px] lg:h-[56px] bg-[#CBAF7C] text-[#223422] rounded-[10px] lg:mt-8 sm:mt-20 md:mt-0  flex items-center mx-auto lg:mx-auto justify-center lg:justify-center gap-5 text-[4vw] sm:text-[20px] font-[400] font-['Figtree'] lg:px-5">
                Meet Our Harversters
                <img
                  src={header_shop_arrow}
                  alt=""
                  className="w-[20px] h-[14px] md:ml-6"
                />
              </button>
            </Link>
          </div>
        </div>

        {/* Testimonials Section */}
        <Testimonal />
      </div>
    </>
  );
};

export default SecondSubsection;
