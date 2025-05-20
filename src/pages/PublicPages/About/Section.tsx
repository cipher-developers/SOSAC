import Topbanner from "../../../assets/About_img/TopBanner.svg";
import header_top_img from "../../../assets/Ellipse 1.svg";

const Section = () => {
  return (
    <>
      <div className="w-full h-[350px] sm:h-[320px] md:h-[350px] lg:h-[350px] relative">
        {/* Top green bar */}
        <div className="bg-[#223422] w-full h-[80px] sm:h-[100px] md:h-[120px]"></div>
        {/* Decorative ellipse image */}
        <div>
          <img
            src={header_top_img}
            className="absolute top-[-60px] sm:top-[-80px] md:top-[-95.73px] right-0 h-[180px] sm:h-[260px] md:h-[344.73px] w-auto"
            alt=""
          />
        </div>
        {/* Banner image */}
        <img
          src={Topbanner}
          alt=""
          className="w-full object-cover h-[350px] sm:h-[320px] md:h-[350px]"
        />

        {/* Centered content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center lg:mt-8 text-white pt-[120px] sm:pt-[100px] md:pt-[140px] text-center">
          <p className="text-[14px] sm:text-[16px] md:text-[18px] bg-[#323232] font-bold font-averia mt-16  mb-2 px-4 py-1 rounded">
            ABOUT US
          </p>
          <p className="text-[7vw] sm:text-[32px] md:text-[48px] lg:text-[64px] font-averia w-[90%] max-w-[944px] font-semibold leading-tight">
            Rooted in <span className="text-[#CE9B33]">Somalia </span>, <br />
            Shared with the World
          </p>
          <p className="w-[90%] max-w-[747px] mt-2  text-[10px] md:text-[16px] font-averia lg:text-[17px] h-auto">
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
