// import fst_image from "../../../../assets/p4.svg";

import header_shop_arrow from "../../../../assets/east.svg";
import arrow from "@/assets/About_img/east (2).svg";
import banner_img from "../../../../assets/About_img/green-glass-serum-bottles-with-dropper-on-white-ba-2024-12-06-10-44-00-utc (1).png";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";

const Sub_section = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ProductService.getProducts(
      undefined, // sort
      true, // paginationWithCount
      undefined, // paginationPage
      undefined, // paginationPageSizes
      undefined, // paginationStart
      4, // paginationLimit
      undefined,
      "*"
    )
      .then((el) => {
        if (el.data?.length) {
          setProducts(el.data);
        }
      })
      .catch(() => toast.error("Faild to fetch API"));

    return () => {};
  }, []);
  // console.log(products);

  return (
    <>
      <div className="bg-[#292E25] w-full h-auto">
        <div className="w-full h-full flex flex-col items-center justify-center pt-[40px]">
          {/* Section Title */}
          <div className="lg:w-[500px] w-full h-auto lg:h-[110px] lg:mb-[-40px] mb-10  ">
            <p className="text-center text-[20px] font-[400] font-['Figtree'] text-[#CBAF7C]">
              PRODUCTS
            </p>
            <p className="lg:text-[46px] text-2xl font-[700] font-['Averia'] text-center text-[#CBAF7C]">
              Premium
              <span className="text-[#CE9B33] font-['Averia'] Serif Libre ">
                {" "}
                Frankincense Essential Oil
              </span>
            </p>
          </div>
          {/* Product Cards */}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-[90%]">
            {products && products.length > 0 ? (
              products.map((card, idx) => (
                <Link
                  to={`/product-detail/${card.documentId}`}
                  key={idx}
                  className="relative flex flex-col items-center lg:mt-24 "
                >
                  <img
                    className="w-full max-w-[308px] h-[400px] object-cover rounded-2xl"
                    src={
                      // @ts-ignore
                      card?.productimage?.url
                        ? import.meta.env.VITE_APP_API_BASE_URL +
                          card?.productimage?.url
                        : ""
                    }
                    alt="Product image"
                  />
                  <div className="w-[90%] max-w-[280px] max-h-[155px] bg-white rounded-3xl shadow-md flex flex-col items-center mt-[-40px] mb-4">
                    <div className="flex items-center justify-center mt-2 md:mt-4 ">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={window.innerWidth < 640 ? 14 : 18}
                          fill={
                            card.Rating && i < card.Rating ? "#FFC94A" : "none"
                          }
                          color="#FFC94A"
                          strokeWidth={1}
                        />
                      ))}
                      <p className="ml-1 text-[12px] text-[#A0A0A0]">
                        {"(" + card.Rating + ")"}
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center space-y-2 text-center px-4 py-2">
                      <p className="md:text-[20px] text-[12px] font-[700] font-['Averia']">
                        {card.Title}
                      </p>
                      <p className="md:text-[14px] text-[10px] px-[2px] font-[400] font-['Figtree'] text-[#333333]">
                        {card.Description?.split(" ").slice(0, 3).join(" ") +
                          (card.Description?.split(" ").length > 3
                            ? "..."
                            : "")}
                      </p>
                      <p className="text-[#794316] text-[16px] font-[900] font-['Figtree']">
                        {"$" + card.Price + ".00"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-2 lg:col-span-4 flex items-center justify-center min-h-[400px]">
                <p className="text-center text-[20px] font-[500] font-['Figtree'] text-white">
                  Products not available at the moment.
                </p>
              </div>
            )}
          </div>

          {/* Explore More Button */}
          <div>
            <Link
              to={"/product"}
              className="w-[217px] h-[56px] bg-[#CBAF7C] text-[#223422] text-[20px] font-[400] px-4 rounded-[10px] md:mt-10 mt-[8px] mb-[24px] lg:mb-0 font-['Figtree'] top-[16px] flex items-center justify-around hover:cursor-pointer"
            >
              Explore More
              <img src={arrow} alt="" className="object-cover" />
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
                  px-4 md:pl-16 md:pr-6

                  rounded-b-2xl
                  sm:rounded-b-none
                  md:rounded-r-4xl
                  flex flex-col justify-center md:gap-y-2 md:pb-2 md:pt-2 md:mt-3 lg:mt-0  lg:mb-0 lg:gap-y-6 mb-2 lg:py-12 lg:pb-24 py-8 md:py-0
                  min-h-[200px] md:h-[420px] lg:h-[520px]
                "
              >
                <p className="text-[5vw] md:text-[22px] lg:text-[58px] lg:mt-4  w-full font[700] md:w-[548px] font-['Averia'] leading-tight">
                  Rooted in
                  <span className="text-[#794316]"> Somali Tradition </span>
                </p>
                <p className="text-[3vw] md:text-[18px] lg:text-[24px] font-[500] font-['Figtree'] text-[#223422]">
                  For centuries, Somali harvesters have carefully collected
                  frankincense resin using methods passed down through
                  generations. This sacred tradition is at the heart of Lubaan
                  Roots.
                </p>
                <Link
                  to={"/product"}
                  className="lg:w-[80vw] w-[100%] max-w-[217px] h-[56px] mt-6 bg-[#794316] text-[#CBAF7C] rounded-[10px] font-['Figtree'] flex items-center justify-center gap-2 hover:cursor-pointer"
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
