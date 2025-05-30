// import product_1 from "../../../../assets/p1.svg";
// import product_2 from "../../../../assets/About_img/liquid-product.png";
// import product_3 from "../../../../assets/About_img/Mask group.png";

import header_shop_arrow from "../../../../assets/About_img/east.svg";
import corner_img from "@/assets/LandingPage/Asterisk.png";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";

const Section = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ProductService.getProducts(
      undefined, // sort
      true, // paginationWithCount
      undefined, // paginationPage
      undefined, // paginationPageSizes
      undefined, // paginationStart
      undefined, // paginationLimit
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
  console.log(products);
  return (
    <div className="bg-[#292E25] w-full h-auto">
      <div className="w-full bg-[#CBAF7C] rounded-tl-[6vw] rounded-tr-[6vw] overflow-hidden relative">
        <div className="w-[92%]  mx-auto flex flex-col justify-center py-[5vw] relative z-10">
          <p className="font-['Averia'] text-[#292E25] font-bold flex justify-center text-[5.7vw] md:text-[2.2vw] lg:text-[2.7vw]  mt-2 mb-6 md:mb-10  text-center">
            Featured Products
          </p>
          <div className="flex flex-col md:flex-row gap-6 md:gap-5 lg:gap-8 items-center justify-center">
            {products
              // @ts-ignore
              .filter((product) => product?.Rating > 3)
              .slice(0, 3) // Limit to only the first 3
              .map((product) => (
                <Link
                  to={"/product"}
                  className="w-full md:w-1/3 bg-white !overflow-hidden rounded-3xl flex flex-col items-center pb-4 shadow-md no-underline"
                >
                  <img
                    src={
                      // @ts-ignore
                      product?.productimage?.url
                        ? import.meta.env.VITE_APP_API_BASE_URL +
                          product?.productimage.url
                        : ""
                    }
                    alt="Product-images"
                    className=" lg:h-[600px]  lg:w-[600px] md:w-[300px] md:h-[300px] w-[600px] h-[400px] !overflow-hidden rounded-2xl object-cover"
                  />
                  <p className="font-['Figtree'] text-[4.5vw] md:text-[2vw] lg:text-[24px] font-[700] text-center mt-4 md:mt-6">
                    {product.Title}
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
