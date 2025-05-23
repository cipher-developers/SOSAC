import sevenBanner from "../../../assets/About_img/SevenBanner.png";
import header_shop_arrow from "../../../assets/east.svg";
import { Link } from "react-router-dom";
const SectionSeven = () => {
  return (
    <>
      <div className="relative w-full">
        <img src={sevenBanner} className="w-full h-auto " alt="" />

        <div className="absolute  inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <p className="md:text-[48px] text-4xl w-screen md:w-[521px] font-semibold md:mb-6 mb-3">
            Join Us in Honoring Tradition
          </p>
          <Link
            to="/product"
            className="w-[321px] h-[40px] bg-[#CBAF7C] text-[#223422] rounded-[10px]  font-Archivo flex items-center justify-evenly gap-2"
          >
            Shop Frankincense Oil{" "}
            <img src={header_shop_arrow} alt="" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default SectionSeven;
