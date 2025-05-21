const forestPoints = [
  "Reforestation: For every bottle sold, we plant 5 Boswellia saplings in collaboration with Somali elders.",
  "Climate Resilience: We fund water catchment systems to help trees survive droughts.",
  "Wildlife: Our 'tapping zones' avoid bird nesting sites and grazing routes.",
];

// Replace with your actual image imports
import img1 from "@/assets/Sustainability/forest1.png";
import img2 from "@/assets/Sustainability/forest2.png";
import img3 from "@/assets/Sustainability/forest3.png";
import img4 from "@/assets/Sustainability/forest4.png";
import img5 from "@/assets/Sustainability/forest5.png";
import img6 from "@/assets/Sustainability/forest6.png";
import img7 from "@/assets/Sustainability/forest7.png";
import img8 from "@/assets/Sustainability/forest8.png";
import img9 from "@/assets/Sustainability/forest9.png";

const forestImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

const ProtectingForest = () => (
  <div className="w-full bg-[#292E25] py-8 px-4 md:px-12">
    <h3 className="text-[#CBAF7C] text-[20px] md:text-[28px] font-semibold mb-4 font-['Averia']">
      Protecting <span className="text-[#CE9B33]">Puntland’s Forests</span>
    </h3>
    <ol className="list-decimal pl-5 text-white text-[17px] md:text-[16px] space-y-2 font-['Figtree'] mb-8">
      {forestPoints.map((point, idx) => (
        <li className="font-['Figtree']" key={idx}>
          {point}
        </li>
      ))}
    </ol>
    {/* Image grid */}
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
      {forestImages.map((img, idx) => (
        <div
          key={idx}
          className="rounded-xl overflow-hidden shadow-md bg-[#31372B]"
        >
          <img
            src={img}
            alt={`Protecting forest ${idx + 1}`}
            className="w-full object-cover h-[140px] md:h-[180px] lg:h-auto"
          />
        </div>
      ))}
    </div>
    {/* Text below images */}
    <div className="text-[16px] md:text-[28px] font-['Figtree'] text-white">
      <span className="text-[#CE9B33] font-semibold">
        Frankincense That Feeds Families.{" "}
      </span>
      <span className="text-[#CE9B33] font-semibold">Education:</span> 100% of
      profits fund schools near harvesting villages. <br />
      <span className="text-[#CE9B33] font-semibold">Healthcare:</span> Mobile
      clinics serve remote resin-collecting communities.{" "}
      <span className="text-[#CE9B33] font-semibold">
        {" "}
        <br className="block md:hidden" />
        Women’s Cooperative:
      </span>{" "}
      We <br className="hidden md:block" /> train women in quality control and
      bottling, creating year-round jobs.
    </div>
  </div>
);

export default ProtectingForest;
