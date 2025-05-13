import BannerImg from "../../../assets/About_img/BannerFive.png";

const SectionFive = () => {
  return (
    <>
      <div className="relative w-full">
        <img src={BannerImg} alt="" className="w-full  " />

        <div className="absolute bottom-0  w-[900px] ml-6 mb-10 text-white px-4">
          <p className="text-[42px] font-bold">The Hands Behind the Oil</p>
          <p className="text-[24px] mt-4">
            Spotlight on harvesters with quotes and stats on fair wages and
            community impact. 90% of our team are women-led households.
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionFive;
