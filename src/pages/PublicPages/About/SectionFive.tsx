import BannerImg from "../../../assets/About_img/BannerFive.png";

const SectionFive = () => {
  return (
    <>
      <div className="relative w-full">
        <img src={BannerImg} alt="" className="w-full object-cover" />
        <div
          className="absolute inset-0 flex flex-col justify-end"
          style={{
            background:
              "radial-gradient(113.48% 113.61% at 60.06% -33.17%, rgba(0, 0, 0, 0) 70.3%, rgba(10, 35, 9, 0.6) 100%)",
          }}
        >
          <div className="w-[90%] max-w-[900px] ml-4  md:ml-6 mb-4 lg:mb-8 md:mb-10 text-white px-2 md:px-4">
            <p className="text-lg lg:text-[42px] font-[700] font-['Averia']">
              The Hands Behind the Oil
            </p>
            <p className="text-xs lg:text-[24px] font-[400] font-['Figtree'] mt-2 md:mt-4">
              Spotlight on harvesters with quotes and stats on fair wages and{" "}
              <span className="hidden md:inline">
                <br />
              </span>
              community impact. 90% of our team are women-led households.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionFive;
