import icon1 from "../../../assets/About_img/icon1.svg";
import icon2 from "../../../assets/About_img/Icon2.svg";
import icon3 from "../../../assets/About_img/Icon3.svg";
import icon4 from "../../../assets/About_img/icon4.svg";
import icon5 from "../../../assets/About_img/icon5.svg";
import icon6 from "../../../assets/About_img/Icon6.svg";

const SectionThree = () => {
  return (
    <>
      <div className="w-full min-h-[60vh] bg-[#292E25] text-white pb-20">
        <div className="flex flex-col items-center justify-center gap-10 max-w-[1280px] mx-auto px-4 sm:px-6">
          <p className="text-[8vw] sm:text-[38px] md:text-[46px] lg:text-[46px] text-[#CE9B33] font-[700] font-['Averia'] text-center mt-8">
            <span className="text-[#CBAF7C]"> Guardians of the</span> Land
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {[
              { icon: icon1, label: "Reforestation efforts" },
              { icon: icon2, label: "Zero-waste production" },
              { icon: icon3, label: "Fair Trade certified" },
              { icon: icon4, label: "Organic sourcing" },
              { icon: icon5, label: "Eco-friendly distillation" },
              { icon: icon6, label: "Local conservation partnerships" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="w-full max-w-[413px] h-[180px] sm:h-[200px] bg-[#CBAF7C] rounded-2xl flex flex-col justify-center  items-center lg:items-start p-4 lg:p-0 lg:px-4 space-y-4 mx-auto"
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className="w-12 h-12 object-contain mx-auto lg:mx-0"
                />
                <p className="text-[5vw] sm:text-[18px] md:text-[24px] font-[500] font-['Figtree'] text-black text-center">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
