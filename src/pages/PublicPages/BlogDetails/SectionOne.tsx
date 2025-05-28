// import React from 'react'
import header_top_img from "../../../assets/Ellipse 1.svg";
import arrow_icon from "../../../assets/Blog-details_img/Group 19.png";

const SectionOne = ({ blogdata }: any) => {
  // console.log(blogdata);
  return (
    <>
      <div className="w-full bg-[#292E25] h-auto relative">
        <div>
          <img
            src={header_top_img}
            className="h-[344.73px] absolute top-[-95.73px] right-0 "
            alt=""
          />
        </div>
        <div className="w-full pt-30 py-10  lg:px-4">
          <div className="flex gap-3 py-2 pb-6 px-8 justify-start">
            <img src={arrow_icon} alt="" />
            <button className="text-[20px] font-['Figtree'] text-[#D7E4DD]">
              Blog Detail
            </button>
          </div>

          <div className="flex flex-col px-8 items-center justify-center">
            <img
              src={"http://localhost:1337" + blogdata.CoverImage.url}
              alt=""
              className="w-full  h-[440px] rounded-3xl mb-6 object-cover"
            />

            <div className="w-full max-w-[620px] flex flex-col gap-4 text-white">
              <p className="text-[#CE9B33] text-[15px] uppercase font-['Figtree']">
                Culture, Nature, Sustainability
              </p>
              {/* DKH LENA ISESOK */}
              <p className="text-[24px] md:text-[32px] font-['Averia'] font-[700] leading-tight">
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(89.3deg, #FFFFFF 15.61%, #323232 131.28%)",
                  }}
                >
                  The Art of Resin Harvesting: A
                </span>{" "}
                <br />
                <span
                  className="bg-clip-text text-transparent "
                  style={{
                    backgroundImage:
                      "linear-gradient(89.3deg, #FFFFFF 15.61%, #323232 131.28%)",
                  }}
                >
                  {" "}
                  Day with Puntland’s Boswellia
                </span>{" "}
                <span className="font-normal">
                  <br />
                  Guardians
                </span>
              </p>

              <p className="text-[20px] font-['Figtree'] font-[400] leading-8">
                A journey into Somalia’s ancient frankincense traditions, where
                every drop of resin carries a story.
              </p>

              <div className="flex flex-col mt-6 gap-4">
                <div className="text-left flex gap-4">
                  <img
                    src={
                      import.meta.env.VITE_APP_API_BASE_URL +
                      blogdata.AuthorImage.url
                    }
                    alt=""
                    className="w-[36px] h-[36px]"
                  />
                  <div>
                    <p className="font-[400] text-white text-[13px] font-['Outfit']">
                      Lubaan Roots Team
                    </p>
                    <p className="text-[#D1EBDD9E] text-[13px] font-[400] font-['Outfit']">
                      Contributors
                    </p>
                  </div>
                </div>

                <p className="text-[15px] font-['Figtree'] text-[#D1EBDD9E]">
                  October 15, 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
