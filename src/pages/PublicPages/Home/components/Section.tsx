import product_1 from "@/assets/LandingPage/product1.png";
import product_2 from "../../../../assets/About_img/liquid-product.png";
import product_3 from "@/assets/LandingPage/product-3.png";
import header_shop_arrow from "../../../../assets/About_img/east.svg";
import corner_img from "@/assets/LandingPage/Asterisk.png";
import { Link } from "react-router-dom";
const products = [
  {
    img: product_1,
    name: "Lubaan Resin Tears",
  },
  {
    img: product_2,
    name: "All-Natural Oil",
  },
  {
    img: product_3,
    name: "Lubaan Skincare Cream",
  },
];

const Section = () => {
  return (
    <div className="bg-[#292E25] w-full h-auto">
      <div className="w-full bg-[#CBAF7C] rounded-tl-[6vw] rounded-tr-[6vw] overflow-hidden relative">
        <div className="w-[92%]  mx-auto flex flex-col justify-center py-[5vw] relative z-10">
          <p className="font-['Averia'] text-[#292E25] font-bold flex justify-center text-[5.7vw] md:text-[2.2vw] lg:text-[2.7vw]  mt-2 mb-6 md:mb-10  text-center">
            Featured Products
          </p>
          <div className="flex flex-col md:flex-row gap-6 md:gap-5 lg:gap-8 items-center justify-center">
            {products.map((product) => (
              <Link
                to={`/product-detail`}
                key={product.name}
                className="w-full md:w-1/3 bg-white !overflow-hidden rounded-3xl flex flex-col items-center pb-4 shadow-md no-underline"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-auto !overflow-hidden  rounded-2xl object-cover"
                />
                <p className="font-['Figtree']  text-[4.5vw] md:text-[2vw] lg:text-[24px] font-[700] text-center mt-4 md:mt-6">
                  {product.name}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8 md:mt-12 w-full flex justify-center lg:justify-start">
            <p className="font-['Figtree'] font-lg text-[3vw] md:text-[2.2vw] lg:text-[2.7vw] leading-snug text-[#292E25] text-center lg:text-start ">
              For generations,{" "}
              <span className="text-[#223422] font-semibold">
                our community
              </span>{" "}
              <span className="font-semibold">has</span>{" "}
              <span className="text-[#794316] font-semibold">
                harvested <br /> frankincense
              </span>{" "}
              with reverence. Discover the <br /> story behind{" "}
              <span className="text-[#794316] font-semibold">Lubaan Roots</span>
              .
            </p>
          </div>
          <div className="flex justify-center lg:justify-start mt-8 md:mt-10">
            <Link
              to={"/product"}
              className="w-[60%] md:w-[30%] lg:w-[14%] min-w-[120px] h-[56px] bg-[#794316] text-[#CBAF7C] rounded-[10px] border border-solid font-['Figtree'] flex items-center justify-center gap-2 text-[4vw] md:text-[24px] hover:cursor-pointer"
            >
              Explore More
              <img src={header_shop_arrow} alt="" className="w-5 h-5" />
            </Link>
          </div>
        </div>
        <div className="w-[32vw] absolute bottom-0 right-0 lg:bottom-[-30px] lg:right-0 rotate-[1.13deg] z-0 pointer-events-none">
          <img
            src={corner_img}
            alt=""
            className="w-full  absolute bottom-0 right-[-35%] h-full object-contain lg:w-full lg:h-[356px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Section;
