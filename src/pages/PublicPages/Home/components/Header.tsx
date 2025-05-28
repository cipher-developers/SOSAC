import header_background from "@/assets/LandingPage/posterPerson.png";
import header_top_img from "@/assets/LandingPage/Ellipse.png";
import header_end_img from "@/assets/LandingPage/vegan.png";
import header_shop_arrow from "@/assets/LandingPage/east2.png";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full relative bg-[#1f2c1d]  overflow-hidden">
        <div className="relative w-[50%] h-[70%] min-w-[250px] min-h-[300px]">
          <img
            src={header_background}
            className="w-full h-full object-cover"
            alt=""
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(314.29deg, rgba(0, 0, 0, 0.63) 16.43%, rgba(0, 0, 0, 0) 61.66%, rgba(0, 0, 0, 0) 100.02%)",
            }}
          />
        </div>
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
              className=" lg:w-auto lg:h-auto md:w-[40%] w-[50%] absolute top-[-1%] right-0 "
              alt=""
            />
          </div>
          <div>
            <img
              src={header_end_img}
              className="lg:w-auto lg:h-auto w-[30%] absolute bottom-0 right-[-12px] lg:right-[-10px] min-w-[100px] min-h-[100px]"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
