import MidBanner from "@/assets/About_img/Midbanner.png";
const SectionTwo = () => {
  return (
    <>
      <div className="w-full h-auto bg-[#292E25] text-white lg:py-60 pt-30 lg:pb-20 md:pb-8 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-[1280px] mx-auto px-4 md:px-8">
          {/* Left Text */}
          <div className="w-full md:w-[40%] text-center md:text-left space-y-4">
            <p className="text-[8vw] md:text-[40px] lg:text-[60px] font-[700] font-['Domine'] text-[#CE9B33] lg:leading-18 ">
              Our <br /> Heritage
            </p>
            <p className="text-base md:text-[14px] lg:text-[24px] font-[400] font['Figtree'] max-w-full md:max-w-[95%] lg:max-w-[95%] mx-auto md:mx-0">
              Brief history of frankincense in Somali culture, including trade
              routes and traditional uses in medicine and rituals. Frankincense
              isn’t just a product—it’s a legacy passed down through
              generations.
            </p>
          </div>

          {/* Center Image */}
          <div className="w-full md:w-[40%] flex justify-center my-0 md:my-0">
            <img
              src={MidBanner}
              className="md:w-full w-auto h-[340px] md:mt-[30px]  max-w-full md:max-w-full lg:h-[500px] rounded-lg"
              alt="Frankincense Tree"
            />
          </div>

          {/* Right Text */}
          <div className="w-full md:w-[40%] text-center md:text-left md:mt-8 lg:pt-0 space-y-4">
            <p className="text-[6vw] font-['Averia'] md:text-[28px] lg:text-[37px] font-[700] text-[#CBAF7C] max-w-full md:max-w-[95%] lg:max-w-[95%] mx-auto md:mx-0 leading-8 lg:leading-11">
              From Tree to <br className="hidden lg:block" /> Bottle: The Art of{" "}
              <br className="hidden lg:block" /> Ethical Harvesting
            </p>
            <p className="text-base md:text-[14px] lg:text-[24px] max-w-full font-[400] font-['Figtree'] md:max-w-[95%] lg:max-w-[95%] mx-auto md:mx-0">
              Describe the sustainable process: How resin is hand-scored from
              Boswellia trees without harming them and the role of seasonal
              harvesting to protect ecosystems. Every drop of Lubaan oil carries
              the patience and skill of our harvesters.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
