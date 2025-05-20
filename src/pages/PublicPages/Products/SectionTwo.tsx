import fst_image from "../../../assets/p4.svg";
// import snd_image from "../../../assets/p5.svg";
// import trd_image from "../../../assets/p6.svg";
// import frth_image from "../../../assets/p7.svg";
// import rating from "../../../assets/Rating.svg";
// import ratingno from "../../../assets/number 4.svg";
import Banner2_img from "../../../assets/Product_img/second_img.png";
import left_arrow from "../../../assets/Group 18.svg";
import right_arrow from "../../../assets/Group 19.svg";
import { Star } from "lucide-react";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";
const SectionTwo = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ProductService.getProducts()
      .then((el) => {
        if (el.data?.length) {
          setProducts(el.data);
        }
      })
      .catch(() => toast.error("Failed to fetch products"));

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
          <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px] mt-[35px] w-[90%] pt-20 pb-20 mx-auto">
            {products.map((el) => (
              <Link
                key={el.id}
                className="hover:cursor-pointer block relative"
                // to={`/product-detail/${el.documentId}`}
                to={"/product-detail/" + el.documentId}
              >
                <div className=" py-10  max-w-[380px] flex flex-col justify-center items-center">
                  <img
                    className="w-[309px] h-[400px] "
                    src={fst_image}
                    alt={el.Title}
                  />

                  <div className="max-w-[280px] top-90 h-[155px] z-1 absolute bg-white rounded-4xl mt-4 ">
                    <div className="flex items-center justify-center pt-[10px] space-x-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          fill={el.Rating && i < el.Rating ? "#FFC94A" : "none"}
                          color="#FFC94A"
                          strokeWidth={1}
                        />
                      ))}
                      <p>{el.Rating}</p>
                    </div>
                    <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px] px-4">
                      <p className="text-[20px] font-semibold">{el.Title}</p>
                      <p className="text-[12px]">{el.Description}</p>
                      <p className="text-[#794316] text-[16px] font-medium">
                        ${el.Price}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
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
          <div className="max-w-[1500px] h-[454px] bg-[#292E25] flex items-center rounded-3xl justify-between pl-10">
            <div className="text-white  space-y-4">
              <p className="text-[8px] lg:text-[38px] md:text-[18px] font-semibold text-[#CBAF7C]">
                Key Features
              </p>
              <p className="lg:text-[20px] md:text-[12px] text-[8px]">
                🌿 Cold-distilled from Boswellia sacra resin. ✊🏾 Directly
                sourced from Puntland harvesters. 🕊️ Used in Somali rituals for
                centuries.
              </p>
            </div>
            <img
              src={Banner2_img}
              alt="Features"
              className=" w-[300px] h-[300px] lg:w-[520px] lg:h-[443px] md:w-200px md:h-200px  object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
