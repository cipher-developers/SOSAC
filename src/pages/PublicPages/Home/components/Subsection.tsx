import fst_image from "../../../../assets/p4.svg";
import snd_image from "../../../../assets/p5.svg";
import trd_image from "../../../../assets/p6.svg";
import frth_image from "../../../../assets/p7.svg";
import header_shop_arrow from "../../../../assets/east.svg";
import banner_img from "../../../../assets/About_img/green-glass-serum-bottles-with-dropper-on-white-ba-2024-12-06-10-44-00-utc (1).png";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
const cards = [
  {
    img: snd_image,
    title: "Essential Oil",
    desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
    price: "$125.00",
    rating: 4.5,
    ratingCount: 4,
  },
  {
    img: frth_image,
    title: "Essential Oil",
    desc: "Harvested by hand. Distilled with tradition.",
    price: "$125.00",
    rating: 4.5,
    ratingCount: 4,
  },
  {
    img: trd_image,
    title: "Essential Oil",
    desc: "Soothing, spiritual and sustainably sourced.",
    price: "$125.00",
    rating: 4.5,
    ratingCount: 4,
  },
  {
    img: fst_image,
    title: "Essential Oil",
    desc: "Harvested Frankincense from Somalia’s Boswellia Trees.",
    price: "$125.00",
    rating: 4.5,
    ratingCount: 4,
  },
];

const Sub_section = () => {
  return (
    <>
      <div className="bg-[#292E25] w-full h-auto">
        <div className="w-full h-full flex flex-col items-center justify-center pt-[40px]">
          {/* Section Title */}
          <div className="lg:w-[479px] w-full h-auto lg:h-[110px] mb-[-40px] lg:mb-0">
            <p className="text-center text-lg text-[#CBAF7C]">PRODUCTS</p>
            <p className="lg:text-[36px] text-2xl font-['Averia'] text-center text-[#CBAF7C]">
              Premium
              <span className="text-[#CE9B33] font-['Averia'] Serif Libre">
                {" "}
                Frankincense Essential Oil
              </span>
            </p>
          </div>
          {/* Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-[90%]">
            {cards.map((card, idx) => (
              <Link
                to="/product-detail"
                key={idx}
                className="relative flex flex-col items-center mt-24"
              >
                <img
                  className="w-full max-w-[400px] h-[350px] object-cover rounded-2xl"
                  src={card.img}
                  alt=""
                />
                <div className="w-[92%] h-[40%] absolute left-[4%] bottom-[-30%] bg-white rounded-4xl shadow-md flex flex-col items-center">
                  <div className="flex items-center justify-center mt-2 gap-1">
                    <Star
                      size={18}
                      fill="#FFC94A"
                      color="#FFC94A"
                      strokeWidth={0}
                    />
                    <Star
                      size={18}
                      fill="#FFC94A"
                      color="#FFC94A"
                      strokeWidth={0}
                    />
                    <Star
                      size={18}
                      fill="#FFC94A"
                      color="#FFC94A"
                      strokeWidth={0}
                    />
                    <Star
                      size={18}
                      fill="#FFC94A"
                      color="#FFC94A"
                      strokeWidth={0}
                    />
                    <Star size={18} color="#6B7280" /> {/* gray-500 */}
                    <span className="text-[#B0B0B0] text-[15px] font-medium ml-1">
                      ({card.ratingCount})
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-[20px] font-semibold">{card.title}</p>
                    <p className="text-[10px] px-[2px]">{card.desc}</p>
                    <p className="text-[#794316] text-[16px] font-medium">
                      {card.price}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {/* Explore More Button */}
          <div>
            <Link
              to={"/product"}
              className="w-[217px] h-[40px] bg-[#CBAF7C] text-[#223422] rounded-[10px] md:mt-40 mt-32 font-Archivo top-[16px] flex items-center justify-around hover:cursor-pointer"
            >
              Explore More
              <img src={header_shop_arrow} alt="" />
            </Link>
          </div>
          {/* Responsive image/text section */}
          <div className="mt-[30px] flex flex-col mb-4 lg:mb-0 md:flex-row items-center overflow-hidden w-[90%] lg:py-20">
            <div className="flex flex-col md:flex-row !overflow-hidden items-center justify-center lg:items-stretch lg:justify-between w-full">
              {/* Image section: responsive width/height and rounded corners */}
              <div className="w-full md:w-[45%] flex !overflow-hidden justify-center md:justify-end">
                <img
                  style={{ overflow: "hidden" }}
                  src={banner_img}
                  alt=""
                  className="
                   !overflow-hidden
                    w-full
                    md:mt-1
                    lg:mt-0
                    min-h-[200px]
                    md:h-[420px] lg:h-[520px]
                    rounded-t-2xl
                    sm:rounded-l-none
                    md:rounded-l-4xl
                    md:rounded-t-none
                    object-cover
                  "
                />
              </div>
              {/* Text section: responsive width/height and rounded corners */}
              <div
                className="
                  w-full md:w-[55%]
                  bg-[#CBAF7C]
                  px-4 md:pl-6 md:pr-6

                  rounded-b-2xl
                  sm:rounded-b-none
                  md:rounded-r-4xl
                  flex flex-col justify-center md:gap-y-2 md:pb-2 md:pt-2 md:mt-3 lg:mt-0  lg:mb-0 lg:gap-y-6 mb-2 lg:py-12 lg:pb-24 py-8 md:py-0
                  min-h-[200px] md:h-[420px] lg:h-[520px]
                "
              >
                <p className="text-[5vw] md:text-[22px] lg:text-[58px]  w-full md:w-[548px] font-['Averia'] leading-tight">
                  Rooted in
                  <span className="text-[#794316]"> Somali Tradition </span>
                </p>
                <p className="text-[3vw] md:text-[18px] lg:text-[22px] text-[#223422]">
                  For centuries, Somali harvesters have carefully collected
                  frankincense resin using methods passed down through
                  generations. This sacred tradition is at the heart of Lubaan
                  Roots.
                </p>
                <Link
                  to={"/product"}
                  className="lg:w-[80vw] w-[100%] max-w-[217px] h-[40px] mt-6 bg-[#794316] text-[#CBAF7C] rounded-[10px] font-['Archivo'] flex items-center justify-center gap-2 hover:cursor-pointer"
                >
                  Explore Our Oil
                  <img src={header_shop_arrow} alt="" className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sub_section;
