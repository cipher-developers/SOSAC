import fairWild from "@/assets/wholesale/fairwild-logo 1.png";
import ecoCert from "@/assets/wholesale/images 1.png";
import halal from "@/assets/wholesale/organic-certification-service 1.png";
import wildHarvest from "@/assets/wholesale/wild-harvest-logo-vector 2.png";
import leaf from "@/assets/wholesale/Vector (1).png";

const Companylogos = () => (
  <div className="w-full bg-[#404837] py-6 flex justify-center items-center">
    <div className="w-full flex flex-row justify-center lg:justify-around lg:max-w-7xl items-center gap-6 sm:gap-10 md:gap-16 lg:gap-28 overflow-x-auto  px-2">
      <img
        src={fairWild}
        alt="FairWild"
        className="h-10 xs:h-12 md:h-16 object-contain flex-shrink-0"
      />
      <img
        src={ecoCert}
        alt="EcoCert"
        className="h-10 xs:h-12 md:h-16 object-contain flex-shrink-0"
      />
      <img
        src={halal}
        alt="Halal"
        className="h-10 xs:h-12 md:h-16 object-contain flex-shrink-0"
      />
      <img
        src={wildHarvest}
        alt="Wild Harvest"
        className="h-10 xs:h-12 md:h-16 object-contain flex-shrink-0"
      />
      <img
        src={leaf}
        alt="Leaf"
        className="h-10 xs:h-12 md:h-16 object-contain flex-shrink-0"
      />
    </div>
  </div>
);

export default Companylogos;
