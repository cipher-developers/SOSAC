import imageDiv from "../../../assets/About_img/imageDiv.svg";

const SectionFour = () => {
  return (
    <>
      <div className="bg-[#292E25] w-full  flex items-center justify-center">
        <div className="flex justify-center flex-col">
          <p className="text-[48px] w-[1030px] text-center text-[#CBAF7C] py-20">
            To honor Somalia’s frankincense legacy while empowering harvesters.
          </p>
          <div className="flex justify-center gap-20">
            <div>
              <img src={imageDiv} alt="" />
            </div>
            <div className="flex flex-col gap-20">
              <div className="w-[624px] h-[132px] ">
                <p className="text-[#CE9B33] text-[38px]">
                  Sustainability Pledge
                </p>
                <p className="text-white text-[24px]">
                  Zero-waste distillation, 1 tree planted for every 10 bottles
                  sold.
                </p>
              </div>
              <div className="flex gap-20 ">
                <div className="w-[256px] border-t-[#CBAF7C] border-t pt-4">
                  <p className="text-[28px] text-[#CBAF7C]">50+ families</p>
                  <p className="text-[16px] text-white">
                    Fair wages for over 50 families.
                  </p>
                </div>
                <div className="border-t-[#CBAF7C] border-t pt-4">
                  <p className="text-[28px] text-[#CBAF7C]">2-3 harvesters</p>
                  <p className="text-[16px] text-white">
                    Spotlight on our harvesters.
                  </p>
                </div>
              </div>
              <div className=" w-[528px] border-t-[#CBAF7C] border-t pt-4">
                <p className="text-[#CBAF7C] text-[28px]">
                  Guardians of the Boswellia Forests
                </p>
                <p className="text-white text-[16px]">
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
    </>
  );
};

export default SectionFour;
