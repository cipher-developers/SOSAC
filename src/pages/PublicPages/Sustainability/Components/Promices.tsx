import briefcase from "@/assets/Sustainability/briefcase.png";
import arrow from "@/assets/Sustainability/arrow-left.png";
import wallet from "@/assets/Sustainability/wallet.png";

const promises = [
  {
    icon: briefcase,
    text: (
      <>
        Wild & Ethical Harvesting: We follow ancestral Somali rules: no
        over-tapping, no harming tree bark, and mandatory rest periods between
        harvests.
      </>
    ),
  },
  {
    icon: wallet,
    text: (
      <>
        Fair Wages: Harvesters earn 3x the local wage, with profits reinvested
        in their communities.
      </>
    ),
  },
  {
    icon: arrow,
    text: (
      <>Zero Waste: Even bark shavings are repurposed as incense or compost.</>
    ),
  },
];

const Promices = () => {
  return (
    <div className="w-full bg-[#292E25] py-8 px-2">
      <h2 className="text-center text-[24px] md:text-[32px] font-['Averia'] font-bold mb-8 text-[#CBAF7C]">
        Our Sustainable <span className="text-[#CE9B33]">Harvest Promise</span>
      </h2>
      <div className="flex flex-col md:flex-row flex-wrap gap-7 md:gap-[28px] mx-auto justify-center items-center">
        {promises.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-5 md:gap-7 items-start md:justify-start justify-center  bg-[#BADFB81F] rounded-[20px]  p-6 md:p-9"
            style={{
              width: "100%",
              maxWidth: 408,
              height: 308,
              minWidth: 0,
            }}
          >
            <div>
              <img src={item.icon} alt="" className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div className="text-[#D8E4D7] text-[16px] md:text-[20px] lg:text-[24px] pb-2 font-['Figtree']">
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Promices;
