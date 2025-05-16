import icon1 from "../../../assets/About_img/icon1.svg";
import icon2 from "../../../assets/About_img/Icon2.svg";
import icon3 from "../../../assets/About_img/Icon3.svg";
import icon4 from "../../../assets/About_img/icon4.svg";
import icon5 from "../../../assets/About_img/icon5.svg";
import icon6 from "../../../assets/About_img/Icon6.svg";

const SectionThree = () => {
  return (
    <>
      <div className="w-full min-h-[60vh] bg-[#223422] text-white pb-20">
        <div className="flex flex-col items-center  justify-center gap-10 max-w-[1280px] mx-auto px-6">
          <p className="text-[46px] text-[#CE9B33]">Guardians of the Land</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className=" w-[413px] h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center   p-4 space-y-4 mx-auto">
              <img
                src={icon1}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Reforestation efforts
              </p>
            </div>

            <div className="w-[413px]  h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center     p-4 space-y-4 mx-auto">
              <img
                src={icon2}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Zero-waste production{" "}
              </p>
            </div>

            <div className="w-[413px]  h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center    p-4 space-y-4 mx-auto">
              <img
                src={icon3}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Fair Trade certified{" "}
              </p>
            </div>

            <div className="w-[413px]  h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center    p-4 space-y-4 mx-auto">
              <img
                src={icon4}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Organic sourcing{" "}
              </p>
            </div>

            <div className="w-[413px]  h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center    p-4 space-y-4 mx-auto">
              <img
                src={icon5}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Eco-friendly distillation{" "}
              </p>
            </div>

            <div className="w-[413px]  h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center    p-4 space-y-4 mx-auto">
              <img
                src={icon6}
                alt="Reforestation Icon"
                className="w-12 h-12 object-contain"
              />
              <p className="text-[20px] font-semibold text-[#223422]">
                Local conservation partnerships{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
