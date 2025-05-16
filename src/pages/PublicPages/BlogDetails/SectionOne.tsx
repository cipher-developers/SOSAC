// import React from 'react'
import header_top_img from "../../../assets/Ellipse 1.svg";
import banner_img from "../../../assets/Blog-details_img/banner.png";
import favIcon from "../../../assets/Blog-details_img/favIcon.png";
import arrow_icon from "../../../assets/Blog-details_img/Group 19.png";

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
        <div className="w-full pt-30 py-10 px-4">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex gap-3 py-2 justify-start">
              <img src={arrow_icon} alt="" />
              <button className="text-[20px] text-white">Blog Detail</button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <img
              src={banner_img}
              alt=""
              className="w-full max-w-[1280px] h-[440px] rounded-3xl mb-6"
            />

            <div className="w-full max-w-[620px] flex flex-col gap-4 text-white">
              <p className="text-[#CE9B33] text-[14px] uppercase tracking-wide">
                Culture, Nature, Sustainability
              </p>

              <p className="text-[28px] md:text-[32px] font-semibold leading-tight">
                The Art of Resin Harvesting: A Day with Puntland’s Boswellia
                Guardians
              </p>

              <p className="text-[16px] text-white/80">
                A journey into Somalia’s ancient frankincense traditions, where
                every drop of resin carries a story.
              </p>

              <div className="flex flex-col mt-6 gap-4">
                <div className="text-left flex gap-4">
                  <img src={favIcon} alt="" className="w-10 h-10" />
                  <div>
                    <p className="font-semibold">Lubaan Roots Team</p>
                    <p className="text-sm text-white/70">Contributors</p>
                  </div>
                </div>

                <p className="text-sm text-white">October 15, 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
