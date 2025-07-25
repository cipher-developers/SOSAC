import banner2 from "../../../assets/About_img/banner2.png";
import about_back from "../../../assets/About_img/accent.png";
const SectionThree = () => {
  return (
    <>
      <div className="max-w-6xl w-full mx-auto p-4 md:p-8">
        <div className="bg-white  overflow-hidden md:flex">
          <div className="md:w-1/2 relative">
            <div className="p-8 relative z-10">
              <img
                alt="A young Somali child smiling while putting chocolate sprinkles on cupcakes."
                className="relative rounded-3xl w-full h-full object-cover shadow-xl z-10"
                src={banner2}
              />
              <img
                src={about_back}
                alt=""
                className="absolute top-0 right-0 pt-35"
              />
            </div>
          </div>
          <div className="md:w-3xl bg-[#F5F1EC] p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-500 tracking-widest mb-4">
                OUR VISION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                Empowered <span className="text-[#C8A98A]">Somali</span>
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
                Communities
              </h1>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We envision a Somalia where every individual has access to basic
                necessities, education, and opportunities for self-reliance. By
                fostering local leadership and global partnerships, we aim to
                break cycles of poverty and conflict.
              </p>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-[#C8A98A] mr-3 mt-1">•</span>
                  <span>
                    Children and adults alike benefit from inclusive education
                    programs (e.g., "4,200+ children enrolled"), fostering
                    skills for self-reliance and leadership.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#C8A98A] mr-3 mt-1">•</span>
                  <span>
                    Partnerships with global institutions amplify local
                    knowledge, bridging gaps in resources and expertise.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
