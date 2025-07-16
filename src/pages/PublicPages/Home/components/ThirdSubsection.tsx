import right_arrow from "../../../../assets/Dashboard/right.png";
import left_arrow from "../../../../assets/Dashboard/left.png";
import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";
import ten from "../../../../assets/Dashboard/10.png";
import elv from "../../../../assets/Dashboard/11.png";
import tlv from "../../../../assets/Dashboard/12.png";
// const blogCards = [
//   {
//     img: blog_1,
//     title: "5 Reasons to Switch to Natural Skincare",
//     desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
//     date: "06 Nov 2035, 03:00 PM",
//   },
//   {
//     img: blog_2,
//     title: "The Man's Guide to Preventing Premature Aging",
//     desc: "I use Lubaan oil every morning—it grounds me.",
//     date: "23 Nov 2035, 05:20 PM",
//   },
//   {
//     img: blog_3,
//     title: "How to Build a Sustainable Grooming Routine",
//     desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
//     date: "31 Nov 2035, 09:20 PM",
//   },
//   {
//     img: blog_1,
//     title: "5 Reasons to Switch to Natural Skincare",
//     desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
//     date: "06 Nov 2035, 03:00 PM",
//   },
//   {
//     img: blog_2,
//     title: "The Man's Guide to Preventing Premature Aging",
//     desc: "I use Lubaan oil every morning—it grounds me.",
//     date: "23 Nov 2035, 05:20 PM",
//   },
//   {
//     img: blog_3,
//     title: "How to Build a Sustainable Grooming Routine",
//     desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
//     date: "31 Nov 2035, 09:20 PM",
//   },
// ];

const ThirdSubsection = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-start mb-12">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">— News</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Latest News &amp; <br />
              Updates
            </h1>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <button className="bg-white border  rounded-full p-3 text-gray-600 hover:bg-gray-100 transition">
              <img src={right_arrow} alt="" />
            </button>
            <button className="bg-[#A78A7F] text-white rounded-full p-3 hover:bg-[#93756b] transition">
              <img src={left_arrow} alt="" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
            <img
              alt="Children gathering around a water source"
              className="w-full h-56 object-cover"
              src={ten}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                New Community Well Opens in Baidoa
              </h3>
              <p className="text-gray-600 mb-4">
                Providing Clean Water to 500+ Families
              </p>
              <a
                className="inline-flex items-center text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition"
                href="#"
              >
                <span className="material-icons text-base mr-2">
                  <img src={header_shop_arrow} alt="" />
                </span>
                Read More
              </a>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
            <img
              alt="A health worker examining a child"
              className="w-full h-56 object-cover"
              src={elv}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                SOSAC Partners with UNDP for Climate Resilience
              </h3>
              <p className="text-gray-600 mb-4">
                Expanding Sustainable Farming....
              </p>
              <a
                className="inline-flex items-center text-sm  font-medium text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition"
                href="#"
              >
                <span className="material-icons text-base mr-2">
                  <img src={header_shop_arrow} alt="" />
                </span>{" "}
                Read More
              </a>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
            <img
              alt="Excited children in a classroom setting"
              className="w-full h-56 object-cover"
              src={tlv}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                From Student to Teacher: Amina's Journey
              </h3>
              <p className="text-gray-600 mb-4">
                How Education Programs Transform Lives
              </p>
              <a
                className="inline-flex items-center text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition"
                href="#"
              >
                <span className="material-icons text-base mr-2">
                  <img src={header_shop_arrow} alt="" />
                </span>{" "}
                Read More
              </a>
            </div>
          </div>
        </div>
        <div className="flex md:hidden items-center space-x-3 mt-8 justify-center">
          <button className="bg-white border border-gray-300 rounded-full p-3 text-gray-600 hover:bg-gray-100 transition">
            <span className="material-icons">arrow_back</span>
          </button>
          <button className="bg-[#A78A7F] text-white rounded-full p-3 hover:bg-[#93756b] transition">
            <span className="material-icons">arrow_forward</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ThirdSubsection;
