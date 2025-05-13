import MidBanner from "../../../assets/About_img/MidBanner.svg";
const SectionTwo = () => {
  return (
    <>
      <div className="w-full min-h-[90vh] bg-[#223422] text-white py-60 pb-20">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-[1280px] mx-auto px-6">
          <div className="text-center md:text-left space-y-4">
            <p className="text-[40px] md:text-[60px] font-semibold text-[#CE9B33]">
              Our Heritage
            </p>
            <p className="text-base md:text-[20px] max-w-[380px] mx-auto md:mx-0">
              Brief history of frankincense in Somali culture, including trade
              routes and traditional uses in medicine and rituals. Frankincense
              isn’t just a product—it’s a legacy passed down through
              generations.
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src={MidBanner}
              className="w-full max-w-[500px] h-auto rounded-lg"
              alt="Frankincense Tree"
            />
          </div>

          <div className="text-center md:text-left space-y-4">
            <p className="text-[28px] md:text-[37px] font-semibold text-[#CBAF7C] max-w-[360px] mx-auto md:mx-0">
              From Tree to Bottle: The Art of Ethical Harvesting
            </p>
            <p className="text-base md:text-[20px] max-w-[360px] mx-auto md:mx-0">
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
