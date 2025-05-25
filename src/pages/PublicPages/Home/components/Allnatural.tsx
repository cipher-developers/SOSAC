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
        <div className="bg-[#292E25] border-none md:border-none sm:border-none pb-4 w-full flex flex-col items-center justify-center px-4 text-center">
          <p className="text-sm lg:text-[20px] font-[400] font-['Figtree'] pb-2 text-[#CBAF7C]">
            ALL NATURAL
          </p>
          <p className="w-full max-w-2xl text-[5vw] md:text-[46px] font-['Averia'] font-[700] leading-tight mb-2">
            <span className="text-[#CE9B33]">Harvested with Respect for </span>
            <span className="text-[#CBAF7C]">Earth & Community</span>
          </p>
          <p className="lg:text-[24px] font-['Figtree'] font-[400] text-sm text-white">
            From Somali soil to your home – ethically, responsibly
          </p>
        </div>

        <div className="bg-[#202820] w-full min-h-[10vh] lg:px-10 flex flex-col items-center justify-center py-8 md:px-4 ">
          <div className="flex flex-col gap-8 md:flex-row md:gap-8 lg:gap-8 items-center justify-center w-full">
            {/* Card 1 */}
            <div className="w-[90vw] max-w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative">
              <div className="relative w-full flex items-center justify-center">
                <img src={back_mask1} alt="Back Mask" />
                <img
                  src={Leaf}
                  alt="Harvesting Icon"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <div className="mt-4">
                <p className="text-lg md:text-xs lg:text-[24px] font-['Averia'] font-[400]  text-white p-5 md:p-2 lg:p-5">
                  <span className="bg-[#C38900]"> Wild Harv</span>esting
                </p>
                <p className="text-sm md:text-[10px] lg:text-[16px] font-[400] font-['Figtree'] text-[#BEBEBE]">
                  Protecting Boswellia trees through sustainable resin
                  collection
                </p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="w-[90vw] max-w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative">
              <div className="relative w-full flex items-center justify-center">
                <img src={back_mask2} alt="Back Mask" />
                <img
                  src={protation}
                  alt="Fair Trade Icon"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <div className="mt-4">
                <p className="text-lg md:text-xs lg:text-[24px] font-['Averia'] font-[400]  text-white  p-5 md:p-2 lg:p-5">
                  <span className="bg-[#41682C]"> Fair Trade</span>
                </p>
                <p className="text-sm md:text-[10px] lg:text-[16px] font-[400] font-['Figtree'] text-[#BEBEBE]">
                  Direct partnerships with Somali harvesters, ensuring fair
                  wages
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="w-[90vw] max-w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative">
              <div className="relative w-full flex items-center justify-center">
                <img src={back_mask3} alt="Back Mask" />
                <img
                  src={Leaf}
                  alt="Zero Waste Icon"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <div className="mt-4">
                <p className="text-lg md:text-xs lg:text-[24px] font-['Averia'] font-[400]  text-white  p-5 md:p-2 lg:p-5">
                  <span className="bg-[#68472C]">Zero Wast</span>e
                </p>
                <p className="text-lg md:text-xs lg:text-[16px] font-[400] font-['Figtree'] text-[#BEBEBE]">
                  Every drop of resin is used – nothing goes to waste
                </p>
              </div>
            </div>
            {/* Card 4 */}
            <div className="w-[90vw] max-w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative">
              <div className="relative w-full flex items-center justify-center">
                <img src={back_mask4} alt="Back Mask" />
                <img
                  src={vector}
                  alt="Cultural Preservation Icon"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <div className="mt-4">
                <p className="text-lg md:text-xs lg:text-[24px] font-['Averia'] font-[400]  text-white  p-5 md:p-2 lg:p-5">
                  <span className="bg-[#682C67]">Cultural P</span>reservation
                </p>
                <p className="text-sm md:text-[10px] lg:text-[16px] font-[400] font-['Figtree'] text-[#BEBEBE]">
                  Sustaining ancient Somali harvesting traditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Allnatural;
