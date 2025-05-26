const SectionTwo = () => {
  return (
    <>
      <div className="w-full  bg-[#292E25] md:pt-40 mt-6 md:mt-0 px-4">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-10 min-h-[500px]">
          <div className="w-full max-w-[580px] mx-auto text-center flex flex-col items-center justify-center mt-[50px] md:mt-0  p-5">
            <p className="text-[#CBAF7C] text-[30px] md:text-[48px] font-['Averia']  ">
              Have Any
              {<span className="text-[#CE9B33]"> Question?</span>}
            </p>
            <p className="text-white text-[18px] font-['Figtree'] md:text-[18px] mt-4">
              Risus turpis blandit tellus orci a. Vel quam lobortis ut nibh
              pretium eu leo. Blandit nibh pharetra viverra velit celerisque sit
              id volutpat.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div className="bg-[#794316] text-white w-full font-['Averia'] max-w-[400px] rounded-3xl h-[200px] flex items-center justify-center text-center text-[36px] md:text-[24px] lg:text-[36px] font-medium px-4">
              Frankincense Oil
            </div>
            <div className="bg-[#CBAF7C] text-[#794316] w-full max-w-[400px] font-['Averia'] rounded-3xl h-[200px] flex items-center justify-center text-center text-[36px] md:text-[24px] lg:text-[36px] font-medium px-4">
              Harvesting
            </div>
            <div className="bg-[#CBAF7C] text-[#794316] w-full max-w-[400px] font-['Averia'] rounded-3xl h-[200px] flex items-center justify-center text-center text-[36px] md:text-[24px] lg:text-[36px] font-medium px-4">
              Payment
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
