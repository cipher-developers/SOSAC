import icon_search from "../../../assets/ProductDetails/Icon (1).png";
import sortBy_icon from "../../../assets/ProductDetails/chevron-down.png";
import profile_icon from "../../../assets/ProductDetails/profile.png";
import raiting_star from "../../../assets/ProductDetails/rating.png";
import review from "../../../assets/ProductDetails/review.png";
import fst_image from "../../../assets/p4.svg";
// import snd_image from "../../../assets/p5.svg";
// import trd_image from "../../../assets/p6.svg";
// import frth_image from "../../../assets/p7.svg";
// import rating from "../../../assets/Rating.svg";
// import ratingno from "../../../assets/number 4.svg";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

const SectionTwo = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ProductService.getProducts(
      undefined, // sort
      true, // paginationWithCount
      undefined, // paginationPage
      undefined, // paginationPageSizes
      undefined, // paginationStart
      4 // paginationLimit
    )
      .then((el) => {
        if (el.data?.length) {
          setProducts(el.data);
        }
      })
      .catch(() => toast.error("Failed to fetch products"));

    return () => {};
  }, []);

  console.log(products);

  return (
    <>
      <div className="bg-[#292E25] w-full h-[200vh]">
        <div className=" max-w-[1280px] h-[1164px] mx-auto">
          <div className="flex flex-col gap-5">
            <p className="text-[20px] text-[#D7E4DD]">Customer Reviews</p>

            <div className="flex items-center justify-between h-[36px]  rounded-xl">
              <div className="flex items-center gap-3 w-1/2 bg-[#CBAF7C12] rounded-xl px-4 h-full">
                <img src={icon_search} alt="search" className="h-[20px]" />
                <input
                  type="text"
                  placeholder="Search reviews..."
                  className="h-[20px] w-full bg-transparent text-white outline-none"
                />
              </div>
              <div className="flex gap-2">
                <p className="text-[15px] text-[#CBAF7C]">Sort By </p>
                <img src={sortBy_icon} alt="" />
              </div>
            </div>
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
            </div>
            <div className="flex flex-col  gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] tet-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 tet-[13px]">Verified Buyer</p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4">
                <img src={review} className="w-[96px] h-[96px]" alt="" />
              </div>
            </div>

            <div className=" h-[110px] ">
              <p className="text-[36px] text-center  text-[#CBAF7C]">
                Related{" "}
                {
                  <span className="text-[#CE9B33] font-Averia Serif Libre">
                    {" "}
                    Products
                  </span>
                }
              </p>
            </div>
            <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px]  w-[90%] pt-20 pb-20 mx-auto">
              {products.map((el) => (
                <Link
                  key={el.id}
                  className="hover:cursor-pointer block relative"
                  to=""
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
                            fill={
                              el.Rating && i < el.Rating ? "#FFC94A" : "none"
                            }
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
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
