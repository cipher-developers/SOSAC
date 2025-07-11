// import BannerImg from "@/assets/About_img/BannerFive1.png";
import icon from "../../../assets/About_img/Icon.png";
import icon1 from "../../../assets/About_img/Icon (1).png";
import icon2 from "../../../assets/About_img/Icon (2).png";
import icon3 from "../../../assets/About_img/Icon (3).png";
import icon4 from "../../../assets/About_img/award.png";
import icon5 from "../../../assets/About_img/battery.png";
import icon6 from "../../../assets/About_img/award.png";

const SectionFive = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Why Support Us
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Every euro you donate goes directly to our projects in Somalia. We
            minimize administrative costs by working with on-the-ground teams,
            ensuring your support reaches those who need it most.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon} alt="" />
              </span>
            </div>
            <p className="text-gray-700">Empowering local communities.</p>
          </div>
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon1} alt="" />
              </span>
            </div>
            <p className="text-gray-700">Sustainable and long-term projects.</p>
          </div>
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon2} alt="" />{" "}
              </span>
            </div>
            <p className="text-gray-700">Transparent operations and updates.</p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon3} alt="" />{" "}
              </span>
            </div>
            <p className="text-gray-700">Empowering local communities.</p>
          </div>
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon4} alt="" />{" "}
              </span>
            </div>
            <p className="text-gray-700">Sustainable and long-term projects.</p>
          </div>
          <div className="bg-[#99745526] p-6 rounded-lg text-center">
            <div className="flex justify-center items-center mb-4">
              <span className="material-icons text-brown-400 text-4xl">
                <img src={icon5} alt="" />{" "}
              </span>
            </div>
            <p className="text-gray-700">Transparent operations and updates.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionFive;
