import Topbanner from "@/assets/About_img/Aboutus-Banner.png";
import header_top_img from "@/assets/LandingPage/Ellipse.png";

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
          <div
            className="mb-2 px-4 mt-12  py-1 rounded"
            style={{
              background:
                "linear-gradient(90deg, rgba(151,151,151,0.2) 0%, rgba(44,62,53,0.2) 100%)",
              backdropFilter: "blur(24px)",
            }}
          >
            <p className="text-[14px] md:text-[18px] font-['Figtree'] font-[400] text-[#D1D5DB] drop-shadow-md">
              ABOUT US
            </p>
          </div>

          <p className="text-[7vw] sm:text-[32px] md:text-[48px] lg:text-[64px] font-['Averia'] w-[90%] max-w-[944px] font-[400] leading-tight">
            Rooted in <span className="text-[#CE9B33]">Somalia </span>, <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                background:
                  "linear-gradient(89.3deg, #FFFFFF 15.61%, #323232 150.28%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Shared with the
            </span>{" "}
            <span className="text-[#CBAF7C]">World</span>
          </p>
          <p className="w-[90%] font-[400] font-['Figtree'] max-w-[747px] mt-2  text-[10px] md:text-[16px]  lg:text-[18px] h-auto">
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
