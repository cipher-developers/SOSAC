const specsRow1 = [
  "100% wild-harvested Boswellia carterii",
  "MOQ: 10kg",
  "Packaging: Amber glass bottles",
];
const specsRow2 = [
  "Certifications: Wild Collection Certified",
  "Download PDF Spec Sheet",
];

const ProductSpecification = () => (
  <div className="w-full bg-[#292E25] py-8 px-2 flex flex-col items-center">
    <h2 className="text-[28px] md:text-[32px]  font-['Averia'] text-[#CBAF7C] text-center mb-6">
      Product <span className="text-[#CE9B33]">Specifications</span>
    </h2>
    {/* First row: 3 columns */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2 max-w-7xl w-full mb-3">
      {specsRow1.map((item, idx) => (
        <div
          key={idx}
          className="text-center border border-[#CBAF7C] hover:bg-[#CE9B33] hover:text-white text-[#CBAF7C] py-1.5 px-3 md:px-2 lg:px-3 rounded-full font-['Outfit'] text-[15px] lg:text-[15px] md:text-[10px]"
        >
          {item}
        </div>
      ))}
    </div>
    {/* Second row: 2 columns */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-2 max-w-7xl w-full">
      {specsRow2.map((item, idx) => (
        <div
          key={idx}
          className="text-center border border-[#CBAF7C] hover:bg-[#CE9B33] hover:text-white text-[#CBAF7C] py-1.5 px-3 rounded-full font-['Outfit'] text-[15px] lg:text-[15px] md:text-[10px]"
        >
          {item}
        </div>
      ))}
    </div>
  </div>
);

export default ProductSpecification;
