import fst_image from "../../../assets/p4.svg";
import snd_image from "../../../assets/p5.svg";
import trd_image from "../../../assets/p6.svg";
import frth_image from "../../../assets/p7.svg";
import rating from "../../../assets/Rating.svg";
import ratingno from "../../../assets/number 4.svg";
import Banner2_img from "../../../assets/Product_img/second_img.png";
import left_arrow from "../../../assets/Group 18.svg";
import right_arrow from "../../../assets/Group 19.svg";

import { Link } from "react-router-dom";
import { useEffect } from "react";
import { ProductService } from "@generated/index";
const SectionTwo = () => {
  useEffect(() => {
    ProductService.getProducts()
      .then((el) => console.log(el))
      .catch((er) => console.log(er));

    return () => {};
  }, []);

  return (
    <>
      <div className="bg-[#223422] w-full  pt-30">
        <div className="w-[80%] h-full   flex flex-col items-center justify-center  mx-auto pt-[40px] ">
          <div className="w-[867px] h-[110px]  ">
            <p className="text-center text-[20px] text-[#CBAF7C]">PRODUCTS</p>
            <p className="text-[36px] text-center text-[#CBAF7C]">
              Premium Frankincense Essential
              {
                <span className="text-[#CE9B33] font-Averia Serif Libre">
                  {" "}
                  Oil – Wild Harvested in Somalia
                </span>
              }
            </p>
          </div>
          <div className="flex items-center gap-[20px] mt-[35px]  justify-between w-[90%] pt-20 pb-20">
            <Link
              className="relative hover:cursor-pointer"
              to={"/product-detail"}
            >
              <img className="w-[309px] h-[400px]" src={fst_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link
              to="/product-detail"
              className="relative hover:cursor-pointer"
            >
              <img className="w-[309px] h-[400px]" src={snd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link
              to="/product-detail"
              className="relative hover:cursor-pointer"
            >
              <img className="w-[309px] h-[400px]" src={trd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/product-detail" className="relative cursor-pointer">
              <img className="w-[309px] h-[400px]" src={frth_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-[20px] mt-[35px]  justify-between w-[90%] pt-20">
            <Link
              to="/product-detail"
              className="relative hover:cursor-pointer"
            >
              <img className="w-[309px] h-[400px]" src={fst_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link to="product-detail" className="relative hover:cursor-pointer">
              <img className="w-[309px] h-[400px]" src={snd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link
              to="/product-detail"
              className="relative hover:cursor-pointer"
            >
              <img className="w-[309px] h-[400px]" src={trd_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
            <Link
              to="/product-detail"
              className="relative hover:cursor-pointer"
            >
              <img className="w-[309px] h-[400px]" src={frth_image} alt="" />
              <div className="w-[280px] h-[155px] absolute bottom-[-120px] left-[15px] bg-white rounded-4xl">
                <div className="flex items-center justify-center pt-[10px]">
                  <img src={rating} alt="" />
                  <img src={ratingno} alt="" />
                </div>
                <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                  <p className="text-[20px] font-semibold">Essential Oil</p>
                  <p className="text-[12px]">
                    100% Wild-Harvested Frankincense from Somalia’s Boswellia
                    Forests.
                  </p>
                  <p className="text-[#794316] text-[16px] font-medium">
                    $125.00
                  </p>
                </div>
              </div>
            </Link>
          </div>
          <div className="mb-20">
            <div className="w-[300px] h-[40px] rounded-[10px] mt-40 font-Archivo  flex items-center justify-between px-3 bg-[#223422]">
              <img src={right_arrow} alt="Previous" className="w-8   h-8" />

              <div className="flex gap-6">
                <p className="w-8 h-8 flex items-center justify-center bg-[#CBAF7C] text-white rounded-full text-sm">
                  1
                </p>
                <p className="w-8 h-8 flex items-center justify-center border border-[#CBAF7C] text-white rounded-full text-sm">
                  2
                </p>
                <p className="w-8 h-8 flex items-center justify-center border border-[#CBAF7C] text-white rounded-full text-sm">
                  3
                </p>
              </div>

              <img src={left_arrow} alt="Next" className="w-8 h-8" />
            </div>
          </div>
          <div className="w-[1500px] h-[454px] bg-[#292E25] flex items-center rounded-3xl justify-between pl-10">
            <div className="text-white  space-y-4">
              <p className="text-[36px] font-semibold text-[#CBAF7C]">
                Key Features
              </p>
              <p className="text-[20px]">
                🌿 Cold-distilled from Boswellia sacra resin. ✊🏾 Directly
                sourced from Puntland harvesters. 🕊️ Used in Somali rituals for
                centuries.
              </p>
            </div>
            <img
              src={Banner2_img}
              alt="Features"
              className="w-[520px] h-[443px] object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
