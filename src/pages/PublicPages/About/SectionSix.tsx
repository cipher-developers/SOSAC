import mapBackground from "../../../assets/About_img/mapBackground.svg";

const SectionSix = () => {
  return (
    <>
      <div className="w-full relative bg-[#292E25] px-4 py-10 sm:py-16 md:py-20 lg:p-20">
        <img
          src={mapBackground}
          className="w-full h-full object-cover absolute top-0 left-0 z-0"
          alt="Map Background"
        />

        <div className="flex items-center justify-center text-center w-full h-full relative z-10">
          <p className="text-[7vw] font-averia sm:text-[32px] md:text-[40px] lg:text-[54px] text-white w-full max-w-[1142px] mx-auto leading-tight">
            To share{" "}
            <span className="text-[#CE9B33]">
              Somalia’s sacred frankincense
            </span>{" "}
            with the world while uplifting the communities who sustain it. A
            future where global wellness
            <span className="text-[#CBAF7C]"> honors cultural roots</span> and
            ecological balance.
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionSix;
