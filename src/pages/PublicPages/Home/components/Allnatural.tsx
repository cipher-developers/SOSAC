import back_mask1 from "../../../../assets/mask1.svg";
import back_mask2 from "../../../../assets/mask2.svg";
import back_mask3 from "../../../../assets/Mask group.svg";
import back_mask4 from "../../../../assets/mask4.svg";
import protation from "../../../../assets/protection.svg";
import Leaf from "../../../../assets/leaf.svg";
import vector from "../../../../assets/Vector.svg";

const allNaturalCards = [
  {
    bg: back_mask1,
    icon: Leaf,
    title: "Harvesting",
    desc: "Protecting Boswellia trees through sustainable resin collection",
  },
  {
    bg: back_mask2,
    icon: protation,
    title: "Fair Trade",
    desc: "Direct partnerships with Somali harvesters, ensuring fair wages",
  },
  {
    bg: back_mask3,
    icon: Leaf,
    title: "Zero Waste",
    desc: "Every drop of resin is used – nothing goes to waste",
  },
  {
    bg: back_mask4,
    icon: vector,
    title: "Cultural Preservation",
    desc: "Sustaining ancient Somali harvesting traditions",
  },
];

const Allnatural = () => {
  return (
    <>
      <div>
        <div className="bg-[#292E25] border-none md:border-none sm:border-none  pb-4 w-full flex flex-col items-center justify-center px-4 text-center">
          <p className="text-sm lg:text-[20px] font-medium pb-2 text-[#CBAF7C]">
            ALL NATURAL
          </p>
          <p className="w-full max-w-[700px]    text-[5vw] md:text-[46px] leading-tight mb-2">
            <span className="text-[#CE9B33]">
              Harvested with Respect for <br />
            </span>
            <span className="text-[#CBAF7C]"> Earth & Community</span>
          </p>
          <p className="lg:text-[18px] text-sm text-white">
            From Somali soil to your home – ethically, responsibly
          </p>
        </div>

        <div className="bg-[#202820] w-full min-h-[10vh] lg:px-10 flex flex-col items-center justify-center py-8">
          <div className="flex flex-col gap-8 md:flex-row md:gap-8 lg:gap-8  items-center justify-center w-full">
            {allNaturalCards.map((card, idx) => (
              <div
                key={idx}
                className="w-[90vw] max-w-[350px] h-[330px] border border-[#41682C4D] rounded-3xl flex flex-col items-center justify-center text-center p-4 relative"
              >
                <div className="relative w-full flex items-center justify-center">
                  <img src={card.bg} alt="Back Mask" />
                  <img
                    src={card.icon}
                    alt="Icon"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-lg font-semibold text-white p-5">
                    {card.title}
                  </p>
                  <p className="text-sm text-[#BEBEBE]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Allnatural;
