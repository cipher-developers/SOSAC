import bgImg from "@/assets/wholesale/ed66cbcd2bc278637c0cd70ae51af1d1ad0cdcb1.png";
import arrow from "@/assets/Sustainability/east (1).svg";

const EthicalSource = () => (
  <div
    className="relative w-full h-[340px] md:h-[698px] flex items-center justify-center"
    style={{
      backgroundImage: `url(${bgImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-[#292E25]/60 "></div>
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full">
      <h2 className="text-white text-[22px] sm:text-[28px] md:text-[32px] lg:text-[48px] font-['Averia']  max-w-5xl mx-auto mb-8">
        Ethically sourced from Somalia’s Boswellia forests. Partner with Lubaan
        Roots for wholesale excellence.
      </h2>
      <button className="mt-2 bg-[#CBAF7C] hover:bg-[#CE9B33] text-[#223422] font-medium px-6 py-2 rounded-lg shadow transition flex items-center gap-2 text-[15px] md:text-[17px]">
        COA and SDS available on request
        <img src={arrow} alt="arrow" className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export default EthicalSource;
