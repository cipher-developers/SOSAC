import bgMap from "@/assets/Contactus/bg.png";
import handImg from "@/assets/Contactus/Love.svg";
import smilyImg from "@/assets/Contactus/Smiling.svg";
import bg_color from "@/assets/Contactus/bg-color.png";

const Banner: React.FC = () => {
  return (
    <div
      className="relative w-full h-[60vh] md:h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: `url(${bgMap})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#223422]/80 z-[-10]"></div>

      {/* Hand image left */}
      <img
        src={handImg}
        alt="Hand"
        className="hidden md:block absolute left-4 lg:left-[100px] bottom-4 md:bottom-42 md:left-3 lg:bottom-[120px] md:w-[120px] lg:w-[180px] z-10"
        style={{ transform: "translateY(20%)" }}
      />

      {/* Optional background color image */}
      <img
        src={bg_color}
        alt="bg color"
        className="absolute right-0 top-0 z-0 w-[100px] md:w-auto"
      />

      {/* Smily image right */}
      <img
        src={smilyImg}
        alt="Smily"
        className="hidden md:block absolute right-2 md:right-0 top-8 lg:top-55 md:top-40 w-[50px] md:w-[80px] lg:w-[120px] z-10"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center pt-8 md:pt-12 pb-6 md:pb-8 px-2">
        <button
          className="mb-4 px-4 md:px-5 py-1 rounded-[8px] bg-[#292E25] text-[16px] md:text-[24px] shadow"
          style={{ backdropFilter: "blur(24px)" }}
        >
          <span
            className="text-transparent bg-clip-text font-['Figtree']"
            style={{
              background:
                "linear-gradient(185.28deg, #FFFFFF 4.78%, #323232 148.98%)",
              WebkitBackgroundClip: "text",
            }}
          >
            Contact Us
          </span>
        </button>
        <div className="flex flex-row items-center gap-2 md:gap-3 mb-2">
          <span className="text-[28px] md:text-[32px] lg:text-[44px] font-['Outfit']">
            💬
          </span>
          <span className="text-white text-[32px] sm:text-[44px] md:text-[70px] font-['Averia'] font-bold leading-tight text-center md:text-left">
            How can we <span className="text-[#CE9B33]">Help?</span>
          </span>
        </div>
        <p className="text-gray-300 text-center font-['Figtree'] text-[14px] sm:text-xs md:text-[18px] mt-2 ">
          Reach out, connect, and let's create a seamless experience together.{" "}
          <br className="hidden md:block" />
          <span className="">Our team will contact you within 12 hours.</span>
        </p>
      </div>
    </div>
  );
};

export default Banner;
