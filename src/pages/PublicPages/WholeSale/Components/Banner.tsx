import Topbanner from "../../../../assets/Sustainability/sustainability.png";
import header_top_img from "../../../../assets/Ellipse 1.svg";

const Banner = () => {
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
            className="mb-2 px-4 py-1 rounded"
            style={{
              background:
                "linear-gradient(90deg, rgba(151,151,151,0.2) 0%, rgba(44,62,53,0.2) 100%)",
              backdropFilter: "blur(24px)",
            }}
          >
            <p className="text-[14px] md:text-[18px] font-['Figtree'] font-normal text-[#D1D5DB] drop-shadow-md">
              Wholesale
            </p>
          </div>
          <p className="text-[28px] sm:text-[36px] md:text-[64px] w-[90vw] max-w-[944px] font-['Averia'] ">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"> Wholesale</span>
          </p>
          <p className="w-[90vw] max-w-[747px] h-auto text-[13px] font-['Figtree'] md:text-base">
            Home /<span className="text-[#CE9B33] font-semibold"> Wholesale </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Banner;
