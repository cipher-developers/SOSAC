// import MidBanner from "@/assets/About_img/Midbanner.png";
import icon from "../../../assets/About_img/Vectorheart.png";
import icon2 from "../../../assets/About_img/drill.png";
import ico3 from "../../../assets/About_img/Vector.png";
import shahram_img from "../../../assets/About_img/shahram.png";
const SectionTwo = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#D5C0A9] text-[#4A4A4A] text-xs font-semibold px-3 py-1 rounded-full mb-4">
            ABOUT SOBAC
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            Direct Action.{" "}
            <span className="text-[#A58D6F]">Sustainable Impact.</span>
          </h1>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            Empowered Communities.
          </h1>
        </div>
      </div>
      <div className="bg-[#D8C6A5] py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <span className="inline-flex items-center bg-white/20 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
              {/* <span className="material-icons mr-2 text-base">push_pin</span> */}
              Our Mission
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              Empower. Sustain. Transform
            </h2>
          </div>
          <div className="flex flex-col md:flex-row h-1/2 ">
            <div className="md:w-1/2 flex ">
              <img
                alt="A young woman in a headscarf holding books and smiling."
                className="rounded-lg shadow-lg w-full sm:w-full md:w-[70%] sm:mb-10 md:mb-0 lg:mb-0"
                src={shahram_img}
              />
            </div>

            <div className="w-full md:w-1/2 md:mt-0 flex flex-col gap-8">
              {/* Block 01 */}
              <div className="flex items-start">
                <div className="text-3xl text-[#997455] mt-15 mr-4 min-w-[40px]">
                  01
                </div>
                <div className="border-l-2 border-[#997455] pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <img src={icon} alt="" className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Health Initiatives
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    We deliver life-saving healthcare services to vulnerable
                    communities in Somalia, addressing urgent needs like
                    maternal care, malnutrition, and disease prevention. Our
                    clinics and mobile health units ensure even remote
                    populations receive medical attention, while training local
                    healthcare workers builds long-term resilience.
                  </p>
                </div>
              </div>

              {/* Block 02 */}
              <div className="flex items-start">
                <div className="text-3xl text-[#997455] mt-15 mr-4 min-w-[40px]">
                  02
                </div>
                <div className="border-l-2 border-[#997455] pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <img src={icon2} alt="" className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Education Programs
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    We break cycles of poverty by providing children and adults
                    with access to quality education. From building schools to
                    training teachers, our programs equip formal communities
                    with the tools to build a brighter future. Special emphasis
                    is placed on girl's education and vocational training for
                    youth.
                  </p>
                </div>
              </div>

              {/* Block 03 */}
              <div className="flex items-start">
                <div className="text-3xl text-[#997455] mt-15 mr-4 min-w-[40px]">
                  03
                </div>
                <div className="border-l-2 border-[#997455] pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <img src={ico3} alt="" className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Sustainable Agriculture &amp; Food Security
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    We empower Somali farmers with climate-smart techniques and
                    resources to combat drought and food insecurity. From
                    irrigation systems to drought-resistant seeds, our projects
                    boost crop yields while promoting environmental
                    sustainability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
