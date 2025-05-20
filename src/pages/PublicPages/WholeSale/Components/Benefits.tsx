import award from "@/assets/wholesale/award.png";
import info from "@/assets/wholesale/info-circle.png";
import subtract from "@/assets/wholesale/Subtract.png";

const benefits = [
  {
    icon: subtract,
    title: "Competitive Pricing",
    desc: "Volume discounts.",
  },
  {
    icon: info,
    title: "Global Export Ready",
    desc: "Seamless logistics.",
  },
  {
    icon: award,
    title: "Certified Pure",
    desc: "Organic, Fair Trade, Halal.",
  },
];

const Benefits = () => (
  <div className="w-full bg-[#292E25] pt-24 py-16 flex justify-center items-center">
    <div className="w-full max-w-7xl flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 px-2 sm:px-4">
      {benefits.map((b) => (
        <div
          key={b.title}
          className="flex-1 bg-[#404837] rounded-xl p-5 sm:p-6 flex flex-col justify-center items-start gap-4 min-h-[170px] h-auto w-full max-w-full md:h-[221px] md:w-[408px]"
        >
          <img src={b.icon} alt="" className="w-[32px] h-[32px] mb-4" />
          <div>
            <span className="font-bold text-white font-['Figtree'] text-[18px] sm:text-[20px] lg:text-[24px]">
              {b.title}
            </span>
            <span className="text-white font-['Figtree'] text-[18px] sm:text-[20px] lg:text-[24px] font-normal">
              {" "}
              – {b.desc}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Benefits;
