// import leaf_img from "../../../../assets/leaf (1).svg";
import back_mask1 from "../../../../assets/mask1.svg";
import back_mask2 from "../../../../assets/mask2.svg";
import back_mask3 from "../../../../assets/Mask group.svg";
import back_mask4 from "../../../../assets/mask4.svg";
import protation from "../../../../assets/protection.svg";
import Leaf from "../../../../assets/leaf.svg";
import vector from "../../../../assets/Vector.svg";

const Allnatural = () => {
  return (
    <>
      <div>
        <div className="bg-[#223422] h-[40vh] w-full flex flex-col items-center justify-center  px-4 text-center">
          <p className="text-[20px] font-medium mb-2 text-[#CBAF7C]">
            ALL NATURAL
          </p>
          <p className="w-[700px] text-[46px]  leading-tight mb-2">
            {<span className="text-[#CE9B33]">Harvested with Respect for</span>}
            {<span className="text-[#CBAF7C]"> Earth & Community</span>}
          </p>
          <p className="text-[18px] text-white">
            From Somali soil to your home – ethically, responsibly
          </p>
        </div>

        <div className="bg-[#202820] w-full h-[60vh] flex gap-20 items-center justify-center ">
          <div className="w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative">
            <div className="relative w-full flex items-center justify-center">
              <img src={back_mask1} alt="Back Mask" />
              <img
                src={Leaf}
                alt="Leaf"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            <div className="mt-4">
              <p className="text-lg font-semibold text-white p-5">Harvesting</p>
              <p className="text-sm text-[#BEBEBE]">
                Protecting Boswellia trees through sustainable resin collection
              </p>
            </div>
          </div>

          <div className="w-[350px] h-[330px] border rounded-3xl flex border-[#41682C4D] flex-col items-center justify-center text-center p-4 relative">
            <div className="relative w-full flex items-center justify-center">
              <img src={back_mask2} alt="Back Mask" />
              <img
                src={protation}
                alt="Leaf"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            <div className="mt-4">
              <p className="text-lg font-semibold text-white p-5">Fair Trade</p>
              <p className="text-sm text-[#BEBEBE]">
                Direct partnerships with Somali harvesters, ensuring fair wages
              </p>
            </div>
          </div>
          <div className="w-[350px] h-[330px] border rounded-3xl border-[#41682C4D] flex flex-col items-center justify-center text-center p-4 relative">
            <div className="relative w-full flex items-center justify-center">
              <img src={back_mask3} alt="Back Mask" />
              <img
                src={Leaf}
                alt="Leaf"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            <div className="mt-4">
              <p className="text-lg font-semibold text-white p-5">Zero Waste</p>
              <p className="text-sm text-[#BEBEBE]">
                Every drop of resin is used – nothing goes to waste
              </p>
            </div>
          </div>
          <div className="w-[350px] h-[330px] border rounded-3xl flex flex-col border-[#41682C4D] items-center justify-center text-center p-4 relative">
            <div className="relative w-full flex items-center justify-center">
              <img src={back_mask4} alt="Back Mask" />
              <img
                src={vector}
                alt="Leaf"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            </div>

            <div className="mt-4">
              <p className="text-lg font-semibold text-white p-5">
                Cultural Preservation
              </p>
              <p className="text-sm text-[#BEBEBE]">
                Sustaining ancient Somali harvesting traditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Allnatural;
