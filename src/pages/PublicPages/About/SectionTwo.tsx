// import MidBanner from "@/assets/About_img/Midbanner.png";
import icon from "../../../assets/About_img/Vectorheart.png";
import icon2 from "../../../assets/About_img/drill.png";
import ico3 from "../../../assets/About_img/Vector.png";
const SectionTwo = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#D8C6A5] text-[#4A4A4A] text-xs font-semibold px-3 py-1 rounded-full mb-4">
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
          <div className="flex flex-col md:flex-row items-start gap-12">
            <div className="w-full md:w-1/2">
              <img
                alt="A young woman in a headscarf holding books and smiling."
                className="rounded-lg shadow-lg w-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGVpe8JD_6UetYx-CxDa57s1YBJ5qNHVxV2ljBJP1Qj7a5rzG-lqq8lhgzHFp4iV_bnM2i8S82-RMb7egeL0MzzTJfSOGv8N74J-XHuV89RHA-RQ7ywZbGolNR8Y7IXmxerAJimw56vXWqfsLMSVCFKRWN9211EJ-AUotlFPxV6LsqT_1b7W8k7JmcU8HItBFRXtbXxFBi-EBZpiDzhT2Zd_l9x3YA19_9owRhjiZbqhLQk3h6b5FPyOqDPoOwEkchGTRT6eF3_co"
              />
            </div>

            <div className="w-full md:w-1/2 space-y-10 mt-8 md:mt-0">
              <div className="flex items-start">
                <div className="text-3xl  text-[#997455] mr-6">01</div>
                <div className="border-l-2 border-coffee pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <span className="material-icons text-gray-700">
                      <img src={icon} alt="" />{" "}
                    </span>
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
              <div className="flex items-start">
                <div className="text-3xl  text-[#997455] mr-6">02</div>
                <div className="border-l-2 border-coffee pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <span className="material-icons text-gray-700">
                      <img src={icon2} alt="" />
                    </span>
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
              <div className="flex items-start">
                <div className="text-3xl  text-[#997455] mr-6">03</div>
                <div className="border-l-2 border-coffee pl-6">
                  <div className="bg-[#997455] w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <span className="material-icons text-gray-700">
                      <img src={ico3} alt="" />{" "}
                    </span>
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
