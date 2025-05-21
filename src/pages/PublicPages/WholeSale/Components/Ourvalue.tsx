import earth from "@/assets/wholesale/🌍.png";
import scope from "@/assets/wholesale/🔬.png";
import carticon from "@/assets/wholesale/🏷️ .png";

const values = [
  {
    icon: earth,
    title: "Direct Sourcing",
    desc: "Cut out middlemen – work with harvesters’ cooperatives",
  },
  {
    icon: scope,
    title: "Premium Quality",
    desc: "Third-party tested for purity (GC/MS reports available)",
  },
  {
    icon: carticon,
    title: "Flexible Options",
    desc: "Private label, bulk sizes (5ml to 20L), custom blends",
  },
];

const Ourvalue = () => {
  return (
    <div className="w-full bg-[#292E25] py-10 px-2 flex flex-col items-center">
      <h1 className="text-3xl md:text-[48px] font-bold text-center text-[#CBAF7C] mb-8 font-['Averia']">
        Our <span className="text-[#CE9B33]"> Value</span>
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-7xl justify-center items-center">
        {values.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-center gap-4 md:gap-6 items-start bg-[#404837] rounded-xl p-5 md:p-8 w-full max-w-[408px] min-h-[200px] mx-auto"
          >
            <img src={item.icon} alt={item.title} className="w-7 h-7 mb-1" />
            <div className="text-[#CBAF7C] text-xl md:text-2xl font-semibold mb-1 font-['Figtree']">
              {item.title}
            </div>
            <div className="text-white text-base md:text-lg font-['Figtree']">
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ourvalue;
