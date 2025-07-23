import signature from "../../../../assets/Dashboard/signature.png";
const Section = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-5xl font-bold text-gray-800 mb-6">Our Mission</h1>
      <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12">
        We bridge the gap between international donors and local communities in
        Somalia, implementing sustainable projects in health, education,
        agriculture, and governance.
      </p>
      <div className="mb-16">
        <img src={signature} alt="" className=" m-auto" />
      </div>
      <div className="bg-[#99745521] border border-gray-200 rounded-4xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 ">
          <div className="text-center relative">
            <p className="text-5xl font-[Helvetica] text-gray-800">15K+</p>
            <p className="text-gray-600 mt-2">
              Individuals reached through health initiatives.
            </p>
            <div
              className="absolute bottom-0 left-1/2 w-full  hidden md:block"
              style={{ transform: "translateX(50%)" }}
            />
          </div>
          <div className="text-center relative">
            <p className="text-5xl font-[Helvetica] text-gray-800">42K+</p>
            <p className="text-gray-600 mt-2">
              Children enrolled in educational programs.
            </p>
            <div
              className="absolute bottom-0 left-1/2 w-full  hidden md:block"
              style={{ transform: "translateX(50%)" }}
            />
          </div>
          <div className="text-center relative">
            <p className="text-5xl font-[Helvetica] text-gray-800">18</p>
            <p className="text-gray-600 mt-2">
              Community wells constructed in drought affected regions.
            </p>
            <div
              className="absolute bottom-0 left-1/2 w-full  hidden md:block"
              style={{ transform: "translateX(50%)" }}
            />
          </div>
          <div className="text-center">
            <p className="text-5xl font-[Helvetica] text-gray-800">60%</p>
            <p className="text-gray-600 mt-2">
              Increase in crop yields via Harvest-Artists.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
