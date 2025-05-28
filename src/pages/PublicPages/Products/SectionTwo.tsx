// import fst_image from "../../../assets/p4.svg";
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

// Product array
// const productCards = [
//   {
//     img: fst_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: snd_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: trd_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: frth_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: fst_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: snd_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: trd_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
//   {
//     img: frth_image,
//     title: "Essential Oil",
//     desc: "100% Wild-Harvested Frankincense from Somalia’s Boswellia Forests.",
//     price: "$125.00",
//     rating,
//     ratingno,
//     link: "/product-detail",
//   },
// ];

// is ma aa rahi ha product
// http://localhost:1337/api/products?populate=*?

const SectionTwo = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ProductService.getProducts(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      "*"
    )
      .then((el) => {
        if (el.data?.length) {
          setProducts(el.data);
        }
      })
      .catch(() => toast.error("Failed to fetch products"));

    return () => {};
  }, []);

  // console.log(products);

  return (
    <>
      <div className="bg-[#292E25] w-full pt-30">
        <div className="w-[80%] h-full flex flex-col items-center justify-center mx-auto pt-[40px] ">
          <div className="w-screen  h-auto px-2 md:px-0 ">
            <p className="text-center text-[16px] md:text-[20px] font-['Figtree'] text-[#CBAF7C]">
              PRODUCTS
            </p>
            <p className="text-center font-['Averia'] text-[#CBAF7C] text-[20px] md:text-[32px] lg:text-[48px] leading-tight">
              Premium Frankincense Essential
              <span className="text-[#CE9B33] font-['Averia']">
                {" "}
                Oil – Wild Harvested in Somalia
              </span>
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
                    // @ts-ignore
                    src={"http://localhost:1337" + el?.productimage.url}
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

              {/* Pagination and features section remain unchanged */}
              <div className="mb-20 mt-2 flex justify-center lg:justify-end w-full">
                <div className="w-[300px] h-[40px] rounded-[10px]  font-Archivo  flex items-center justify-between px-3 bg-[#223422]">
                  <img src={right_arrow} alt="Previous" className="w-8   h-8" />
                  <div className="flex gap-6">
                    <p className="w-8 h-8 flex items-center justify-center bg-[#794316] text-white rounded-full text-sm">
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
              <div
                className="flex flex-col lg:flex-row items-center rounded-3xl justify-between pl-4 pr-0 lg:pl-10 lg:pr-0 w-full max-w-[1500px] h-auto lg:h-[454px] mx-auto"
                style={{
                  background:
                    "linear-gradient(175.81deg, rgba(184, 224, 203, 0.063) 27.37%, rgba(178, 220, 198, 0.112) 96.85%)",
                }}
              >
                <div className="text-white space-y-4 max-w-full lg:max-w-[752px] py-6 lg:py-0">
                  <p className="text-[32px] md:text-[40px] lg:text-[48px] font-['Averia'] text-white">
                    Key Features
                  </p>
                  <p className="text-[16px] md:text-[20px] lg:text-[24px] font-['Figtree']">
                    🌿 Cold-distilled from Boswellia sacra resin. ✊🏾 Directly
                    sourced from Puntland harvesters. 🕊️ Used in Somali rituals
                    for centuries.
                  </p>
                </div>
                <img
                  src={Banner2_img}
                  alt="Features"
                  className="w-full max-w-[350px] md:max-w-[420px] lg:max-w-[520px] h-auto lg:h-[443px] object-cover rounded-xl mt-4 lg:mt-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
