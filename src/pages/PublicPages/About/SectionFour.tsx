import imageDiv from "../../../assets/About_img/imageDiv.svg";

const SectionFour = () => {
  return (
    <div className="bg-[#292E25] w-full py-6 md:py-0 ">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-[48px] text-center text-[#CBAF7C] font-[400] font-['Averia'] mx-auto max-w-[1030px] mb-0 md:mb-12 lg:mb-16">
          To honor{" "}
          <span className="text-[#CE9B33]"> Somalia's frankincense </span>{" "}
          legacy while empowering harvesters.
        </h2>

        {/* Content Container - Different layouts based on screen size */}
        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-10 md:gap-8 lg:gap-20 pb-10 lg:pb-0">
          {/* Image - Full width on mobile, proportional on larger screens */}
          <div className="w-full max-w-[280px] md:w-auto md:max-w-none order-first md:order-none ">
            <img
              src={imageDiv || "/placeholder.svg"}
              className="h-auto w-full lg:h-full hidden lg:block"
              alt="Frankincense distillation vessel"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-10 md:gap-12 lg:gap-20 w-full md:w-auto">
            {/* Sustainability Pledge */}
            <div className="w-full md:w-auto lg:w-[624px]">
              <p className="text-[#CE9B33] text-2xl md:text-3xl lg:text-[38px] font-['Averia'] font-[700] mb-2">
                Sustainability Pledge
              </p>
              <p className="text-white text-lg md:text-xl lg:text-[24px] font-['Figtree'] font-[400]">
                Zero-waste distillation, 1 tree planted for every 10 bottles
                sold.
              </p>
            </div>

            {/* Stats Section - Stack on mobile, row on larger screens */}
            <div className="flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-20">
              <div className="w-full md:w-[256px] border-t border-t-[#CBAF7C] pt-4">
                <p className="text-xl md:text-2xl lg:text-[28px] text-[#CBAF7C] font-[400] font-['Averia']">
                  50+ families
                </p>
                <p className="text-sm md:text-base lg:text-[16px] text-white font-[400] font-['Figtree']">
                  Fair wages for over 50 families.
                </p>
              </div>
              <div className="w-full md:w-auto lg:w-[256px] border-t border-t-[#CBAF7C] pt-4">
                <p className="text-xl md:text-2xl lg:text-[28px] text-[#CBAF7C] font-[400] font-['Averia']">
                  2-3 harvesters
                </p>
                <p className="text-sm md:text-base lg:text-[16px] text-white font-[400] font-['Figtree']">
                  Spotlight on our harvesters.
                </p>
              </div>
            </div>

            {/* Guardians Section */}
            <div className="w-full md:w-auto lg:w-[528px] border-t border-t-[#CBAF7C] pt-4">
              <p className="text-xl md:text-2xl lg:text-[28px] text-[#CBAF7C] font-[400] font-['Averia']  mb-2">
                Guardians of the Boswellia Forests
              </p>
              <p className="text-sm md:text-base lg:text-[16px] text-white font-[400] font-['Figtree']">
                We harvest resin using ancient Somali techniques that ensure
                trees thrive for generations. Every cut is made with care, and
                every drop of resin honors the balance between nature and
                livelihood.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionFour;
