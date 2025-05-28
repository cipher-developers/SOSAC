import { useState } from "react";

const specsRow1 = [
  "100% wild-harvested Boswellia carterii",
  "MOQ: 10kg",
  "Packaging: Amber glass bottles",
];
const specsRow2 = [
  "Certifications: Wild Collection Certified",
  "Download PDF Spec Sheet",
];

const ProductSpecification: React.FC = () => {
  const [selected, setSelected] = useState<string | false>(false);
  return (
    <div className="w-full bg-[#292E25] py-8 px-2 flex flex-col items-center">
      <h2 className="text-[28px] md:text-[32px]  font-['Averia'] text-[#CBAF7C] text-center mb-6">
        Product <span className="text-[#CE9B33]">Specifications</span>
      </h2>
      {/* First row: 1 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2 max-w-7xl w-full mb-3">
        {specsRow1.map((item, idx) => {
          const isSelected = selected === `row1-${idx}`;
          return (
            <div
              key={idx}
              className={`text-center border border-[#CBAF7C] py-1.5 px-3 md:px-2 lg:px-3 rounded-full font-['Outfit'] text-[15px] lg:text-[15px] md:text-[10px] cursor-pointer ${
                isSelected
                  ? "bg-[#CE9B33] text-white"
                  : "text-[#CBAF7C] bg-transparent hover:bg-[#CE9B33] focus:bg-[#CE9B33] hover:text-white focus:text-white"
              }`}
              onClick={() => setSelected(isSelected ? false : `row1-${idx}`)}
            >
              {item}
            </div>
          );
        })}
      </div>
      {/* Second row: 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-2 max-w-7xl w-full">
        {specsRow2.map((item, idx) => {
          const isSelected = selected === `row2-${idx}`;
          return (
            <div
              key={idx}
              className={`text-center border border-[#CBAF7C] py-1.5 px-3 rounded-full font-['Outfit'] text-[15px] lg:text-[15px] md:text-[10px] cursor-pointer ${
                isSelected
                  ? "bg-[#CE9B33] text-white"
                  : "text-[#CBAF7C] bg-transparent hover:bg-[#CE9B33] focus:bg-[#CE9B33]  hover:text-white focus:text-white"
              }`}
              onClick={() => setSelected(isSelected ? false : `row2-${idx}`)}
            >
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductSpecification;
