import one from "../../../../assets/Dashboard/one.png";
import two from "../../../../assets/Dashboard/two.png";
import three from "../../../../assets/Dashboard/three.png";
import four from "../../../../assets/Dashboard/four.png";
import five from "../../../../assets/Dashboard/bg.png";
import arrow from "../../../../assets/Dashboard/Vector.png";

const Allnatural = () => {
  return (
    <>
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold font-[Helvetica] mb-4 text-black">
          How you can Help
        </h1>
        <p className="text-black max-w-2xl mx-auto">
          Fund urgent projects like clean water, healthcare, and education.
          Every euro reaches the ground
        </p>
      </div>
      <div
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${five})` }}
      >
        <div className="relative z-10 py-16 px-4 ">
          <div className=" flex flex-col items-center gap-4 space-y-8 md:space-y-0 md:flex-row md:justify-center md:space-x-4 md:items-start relative">
            {/* Card 1 */}
            <div className="w-75 relative">
              <div className="bg-[#997455] h-50 rounded-2xl p-6 shadow-lg text-white relative z-10">
                <div className="bg-[#D5C0A933] bg-opacity-30 rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  <img src={one} alt="" />
                </div>
                <h3 className="font-bold font-[Helvetica] text-lg">
                  Make a Donation
                </h3>
                <p className="text-sm opacity-80 mt-2">
                  Support our mission with any amount.
                </p>
                <button className="bg-[#997455] border-4   rounded-full w-10 h-10 flex items-center justify-center mt-4 absolute -bottom-5 -right-5">
                  <span className="material-icons text-white">
                    <img src={arrow} alt="" />{" "}
                  </span>
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-75 relative md:mt-20">
              <div className="bg-[#997455]  h-50 rounded-2xl p-6 shadow-lg text-white relative z-10">
                <div className="bg-[#D5C0A933] bg-opacity-30 rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  <img src={two} alt="" />
                </div>
                <h3 className="font-bold font-[Helvetica] text-lg">
                  Sponsor a Project
                </h3>
                <p className="text-sm opacity-80 mt-2">
                  Fund a specific initiative in full.
                </p>
                <button className="bg-[#997455] border-4  rounded-full w-10 h-10 flex items-center justify-center mt-4 absolute -bottom-5 -right-5">
                  <span className="material-icons text-white">
                    <img src={arrow} alt="" />{" "}
                  </span>
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-75 relative md:mt-40">
              <div className="bg-[#997455] h-50 rounded-2xl p-6 shadow-lg text-white relative z-10">
                <div className="bg-[#D5C0A933] bg-opacity-30 rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  <img src={three} alt="" />
                </div>
                <h3 className="font-bold font-[Helvetica] text-lg">
                  Volunteer
                </h3>
                <p className="text-sm opacity-80 mt-2">
                  Join our team and make a difference.
                </p>
                <button className="bg-[#997455] border-4 rounded-full w-10 h-10 flex items-center justify-center mt-4 absolute -bottom-5 -right-5">
                  <span className="material-icons text-white">
                    <img src={arrow} alt="" />{" "}
                  </span>
                </button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="w-75 relative md:mt-60">
              <div className="bg-[#997455] h-50 rounded-2xl p-6 shadow-lg text-white relative z-10 rounded-br-lg">
                <div className="bg-[#D5C0A933] bg-opacity-30 rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  <img src={four} alt="" />
                </div>
                <h3 className="font-bold font-[Helvetica] text-lg">
                  Partner with Us
                </h3>
                <p className="text-sm opacity-80 mt-2">
                  Collaboration with SOSAC to create impact.
                </p>
                <button className="bg-[#997455] border-4 rounded-full w-10 h-10  flex items-center justify-center mt-4 absolute -bottom-5 -right-5">
                  <span className="material-icons text-white">
                    <img src={arrow} alt="" />{" "}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Allnatural;
