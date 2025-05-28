import header_background from "../../../../assets/original-77d6c660206671b2e363fe89af087225.svg";
import header_top_img from "../../../../assets/Ellipse 1.svg";
import header_end_img from "../../../../assets/vegan.svg";
import header_shop_arrow from "../../../../assets/About_img/east copy.svg";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full relative bg-[#1f2c1d]  overflow-hidden">
        <img
          src={header_background}
          className="w-[50%] h-[70%] min-w-[250px] min-h-[300px]"
          alt=""
        />
        <div className="w-[57%] absolute top-[35%] left-[38%] min-w-[250px] min-h-[200px]">
          <div>
            <p className="font-['Averia'] text-[4.5vw] leading-[1] text-white min-text-[24px]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                {" "}
                Ancient Purity, Modern <br />{" "}
              </span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Wellness – Frankincense <br />
              </span>
            </p>
            <p className="font-['Averia'] text-[4.3vw] leading-[1] text-[#fff] min-text-[24px]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                {" "}
                from the Heart of{" "}
                <span className="text-[#CBAF7C] inline-block">Somalia</span>
              </span>
            </p>
            <p className="font-light text-[10px] lg:text-lg  leading-[1] text-[#fff] mt-3 ">
              Ethically Harvested. Sustainably Crafted.
            </p>
          </div>
          <div>
            <Link
              to="/product"
              className="w-[17%] lg:w-[20%] min-w-[120px] h-[35px] lg:h-[40px] bg-[#CE9B33] text-[#223422] rounded-[10px] mt-10 font-Archivo flex items-center justify-around hover:cursor-pointer"
            >
              Shop Now
              <img src={header_shop_arrow} alt="" />
            </Link>
          </div>
        </div>
        <div>
          <div>
            <img
              src={header_top_img}
              className="h-[24%]  absolute top-[-7%] right-0 min-h-[80px]"
              alt=""
            />
          </div>
          <div>
            <img
              src={header_end_img}
              className="w-[28%] h-[28%] absolute bottom-0 right-[-12px] lg:right-[-80px] min-w-[100px] min-h-[100px]"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
