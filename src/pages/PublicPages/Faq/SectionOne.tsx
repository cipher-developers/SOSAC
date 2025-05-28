// import React from 'react'
import Topbanner from "@/assets/FAQ/FAQ oil page pic.png";
import header_top_img from "../../../assets/Ellipse 1.svg";

const SectionOne = () => {
  return (
    <>
      <div className="w-full h-[220px] md:h-[350px] relative">
        <div className="bg-[#292E25] w-full h-[80px] md:h-[120px]"></div>
        <div>
          <img
            src={header_top_img}
            className="h-[160px] md:h-[344.73px] absolute top-[-45px] md:top-[-95.73px] right-0"
            alt=""
          />
        </div>
        <img
          src={Topbanner}
          alt=""
          className="w-full object-cover h-[220px] md:h-[350px]"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white top-24 md:top-60 text-center">
          <div
            className="mb-2 px-4 py-1 rounded-md"
            style={{
              background:
                "linear-gradient(90deg, rgba(151,151,151,0.2) 0%, rgba(44,62,53,0.2) 100%)",
              backdropFilter: "blur(24px)",
            }}
          >
            <p className="text-[14px] md:text-[18px] font-['Figtree'] font-normal text-[#D1D5DB] drop-shadow-md">
              FAQ's
            </p>
          </div>
          <p className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[64px] w-[90vw] max-w-[944px] font-['Averia'] ">
            Frequently Asked <span className="text-[#CE9B33]">Questions</span>
          </p>

          <p className="w-[90vw] max-w-[747px] h-auto text-[13px] font-[400]  md:text-[18px]">
            Home /<span className="text-[#CE9B33] font-semibold"> FAQ's </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
