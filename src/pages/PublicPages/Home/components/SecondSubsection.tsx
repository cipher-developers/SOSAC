import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";
import branding_img from "../../../../assets/Dashboard/8.jpg";
import { Link } from "react-router-dom";

const SecondSubsection = () => {
  return (
    <>
      <div className=" mx-auto  flex flex-col md:flex-row items-center justify-center min-h-[600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div className="w-full">
            <img
              alt="A group of smiling children"
              className="rounded-3xl w-full h-auto object-cover"
              src={branding_img}
            />
          </div>
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-light text-[#33333399] font-[Helvetica]">
              Bridging Global Support with Local
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-2">
              Solutions in Somalia
            </h2>
            <p className="mt-6 text-gray-600">
              Stichting SOSAC connects international donors directly with Somali
              communities to implement sustainable projects in health,
              education, agriculture, and governance. We ensure resources are
              used efficiently to create measurable, lasting impact."
            </p>
            <button className="mt-8 inline-flex items-center w-[300px] m-auto justify-center bg-[#D5C0A9] text-gray-800 font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300">
              <Link to="/about">More About SOSAC</Link>
              <span className="material-icons ml-2">
                <img src={header_shop_arrow} alt="" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SecondSubsection;
