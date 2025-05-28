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
  console.log(products);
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
          <div className="max-w-4xl  h-auto px-2 md:px-0 ">
            <p className="text-center text-[16px] md:text-[20px] font-['Figtree'] text-[#CBAF7C]">
              PRODUCTS
            </p>
            <p className="text-center font-['Averia'] text-[#CBAF7C] text-[21px] md:text-[32px]  lg:text-[48px] leading-tight">
              Premium Frankincense Essential
              <span className="text-[#CE9B33] font-['Averia']">
                {" "}
                Oil – Wild Harvested in Somalia
              </span>
            </p>
          </div>
          {/* First row */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[15px] mt-[35px] w-full pt-10 pb-8 justify-items-center">
            {products.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={`/product-detail/${item.documentId}`}
                className="relative hover:cursor-pointer mb-30"
              >
                {/* Use API image if available, otherwise fallback */}
                <img
                  className=""
                  src={
                    // @ts-ignore
                    import.meta.env.VITE_APP_API_BASE_URL + el?.productimage.url
                  }
                  alt={item.Title || ""}
                />
                <div className="md:w-[280px] md:h-[155px] absolute bottom-[-120px] lg:left-[15px] md:left-[10px] left-[2px] bg-white rounded-4xl">
                  <div className="flex items-center justify-center pt-[10px]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        fill={
                          item.Rating && i < item.Rating ? "#FFC94A" : "none"
                        }
                        color="#FFC94A"
                        strokeWidth={1}
                      />
                    ))}
                    <span className="text-[12px] text-[#A0A0A0] font-[500] font-[Figtree]">
                      {"(" + item.Rating + ")"}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px]">
                    <p className="md:text-[20px] text-[16px] font-['Averia'] font-semibold">
                      {item.Title}
                    </p>
                    <p className="md:text-[14px] text-[10px] font-['Figtree'] px-1 md:px-4">
                      {item.Description}
                    </p>
                    <p className="text-[#794316] font-['Figtree']  md:text-[16px] text-[10px] pb-4 md:pb-0 font-[900] ">
                      {"$"}
                      {item.Price}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination and features section remain unchanged */}
          <div className="mb-20 mt-2 flex justify-center lg:justify-end w-full">
            <div className="w-[300px] h-[40px] rounded-[10px]  font-Archivo  flex items-center justify-between px-3 bg-[#292E25]">
              <img src={right_arrow} alt="Previous" className="w-8   h-8" />
              <div className="flex gap-6">
                <p className="w-8 h-8 flex items-center justify-center bg-[#794316] text-white rounded-full text-sm">
                  1
                </p>
                <p className="w-8 h-8 flex items-center justify-center bg-[#223422] border border-[#CBAF7C] text-white rounded-full text-sm">
                  2
                </p>
                <p className="w-8 h-8 flex items-center justify-center bg-[#223422] border border-[#CBAF7C] text-white rounded-full text-sm">
                  3
                </p>
              </div>
              <img src={left_arrow} alt="Next" className="w-8 h-8" />
            </div>
          </div>
          <div
            className="flex flex-row items-center rounded-3xl justify-between pl-4 pr-0 lg:pl-10 lg:pr-0 w-full max-w-[1500px] h-auto lg:h-[454px] mx-auto"
            style={{
              background:
                "linear-gradient(175.81deg, rgba(184, 224, 203, 0.063) 27.37%, rgba(178, 220, 198, 0.112) 96.85%)",
            }}
          >
            <div className="text-white space-y-4 max-w-full lg:max-w-[752px] py-6 lg:py-0">
              <p className="text-[22px] md:text-[32px] lg:text-[48px] font-['Averia'] text-white">
                Key Features
              </p>
              <p className="text-[7px] md:text-[14px] lg:text-[24px] font-['Figtree']">
                🌿 Cold-distilled from Boswellia sacra resin. ✊🏾 Directly
                sourced from Puntland harvesters. 🕊️ Used in Somali rituals for
                centuries.
              </p>
            </div>
            <img
              src={Banner2_img}
              alt="Features"
              className="w-full max-w-[150px] md:max-w-[220px] lg:max-w-[520px] h-auto lg:h-[443px] object-cover rounded-xl md:mt-0 lg:mt-0"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
