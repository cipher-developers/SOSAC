import image from "@/assets/wholesale/A close-up of amber frankincense tears scattered on a textured parchment background..png";
import arrow from "@/assets/wholesale/east.png";
const Ethicaloil = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full mt-[50px] md:mt-[80px] lg:mt-[110px] pt-[50px] bg-[#292E25]">
      <p className="text-[30px] md:text-[48px] lg:text-[54px] font-bold font-['Averia'] text-[#CBAF7C] text-center leading-tight mb-3">
        Ethical Frankincense Oil <br className="hidden md:block" />
        for <span className="text-[#CE9B33]">Brands &amp; Retailers</span>
      </p>
      <p className="text-white text-[20px] md:text-lg text-center max-w-lg mb-8 px-6 md:px-0 font-['Figtree']">
        Partner directly with Somali harvesters to source premium, traceable
        Boswellia carterii oil for your business.
      </p>
      <button className="bg-[#D5B374] hover:bg-[#CE9B33] font-['Figtree'] text-[#223422]  px-7 py-3 rounded-lg shadow transition text-[20px] md:text-lg flex items-center gap-2 mb-6">
        Request Wholesale Pricing
        <span className="inline-block pt-1">
          <img src={arrow} alt="" />
        </span>
      </button>
      <img src={image} alt="" className="mt-5 lg:mt-12 mb-4" />
    </div>
  );
};
export default Ethicaloil;
