import right_arrow from "../../../../assets/Dashboard/right.png";
import left_arrow from "../../../../assets/Dashboard/left.png";
import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";
import ten from "../../../../assets/Dashboard/10.png";
import elv from "../../../../assets/Dashboard/11.png";
import tlv from "../../../../assets/Dashboard/12.png";

const ThirdSubsection = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-2">— News</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Latest News &amp; <br /> Updates
          </h1>
        </div>
        {/* Arrows for desktop */}
        <div className="hidden md:flex items-center gap-4">
          <button className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#997455] hover:text-white "
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#997455] hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[ten, elv, tlv].map((imgSrc, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden flex flex-col"
          >
            <img
              alt="Card Image"
              className="w-full h-56 object-cover"
              src={imgSrc}
            />
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {index === 0 && "New Community Well Opens in Baidoa"}
                {index === 1 &&
                  "SOSAC Partners with UNDP for Climate Resilience"}
                {index === 2 && "From Student to Teacher: Amina's Journey"}
              </h3>
              <p className="text-gray-600 mb-4 flex-grow">
                {index === 0 && "Providing Clean Water to 500+ Families"}
                {index === 1 && "Expanding Sustainable Farming...."}
                {index === 2 && "How Education Programs Transform Lives"}
              </p>
              <a
                href="#"
                className="inline-flex w-[40%] items-center text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition mt-auto"
              >
                <img
                  src={header_shop_arrow}
                  alt="arrow"
                  className="mr-2 w-4 h-4"
                />
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows for mobile */}
      <div className="flex md:hidden items-center gap-3 mt-8 justify-center">
        <button className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-[#997455] hover:text-white "
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button className="w-10 h-10 rounded-full hover:bg-[#997455] bg-white border border-[#997455] flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-[#997455] hover:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ThirdSubsection;
