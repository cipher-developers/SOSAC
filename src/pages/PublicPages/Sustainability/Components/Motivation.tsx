import bgImg from "@/assets/Sustainability/bgimage.png"; // Replace with your actual image path
import arrow from "@/assets/Sustainability/east (1).svg"; // Replace with your actual image path
const Motivation = () => (
  <div
    className="relative w-full h-[320px] md:h-[380px] flex items-center justify-center"
    style={{
      backgroundImage: `url(${bgImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-[#292E25]/70"></div>
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
      <p className="text-[20px] md:text-[28px] font-['Averia'] font-medium text-white mb-6 leading-snug max-w-3xl">
        <span className="text-[#CBAF7C]">
          Your Purchase Protects a Legacy:{" "}
        </span>
        <span className="text-[#CE9B33] font-semibold">
          Choosing Lubaan Roots means:
        </span>{" "}
        <span className="text-white">
          1 tree safeguarded from{" "}
          <span className="text-[#CE9B33] font-semibold">overharvesting</span>,
          1 hour of education for a harvester’s child, 1 tradition kept alive
          for future generations.
        </span>
      </p>
      <button className="bg-[#CBAF7C] hover:bg-[#CE9B33] text-[#223422] font-semibold px-7 py-2 rounded-lg shadow transition flex items-center gap-2">
        Shop with Purpose
        <img src={arrow} alt="arrow" className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export default Motivation;
