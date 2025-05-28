import icon_search from "../../../assets/ProductDetails/Icon (1).png";
import sortBy_icon from "../../../assets/ProductDetails/chevron-down.png";
import profile_icon from "../../../assets/ProductDetails/profile.png";
import raiting_star from "../../../assets/ProductDetails/rating.png";
// import review from "../../../assets/ProductDetails/review.png";
// import fst_image from "../../../assets/p4.svg";
// import fst_image from "../../../assets/p4.svg";
import img1 from "@/assets/ProductDetails/A woman meditating peacefully on a yoga mat in a sunlit room filled with lush green plants and softly glowing candles..png";
import img2 from "@/assets/ProductDetails/A person sitting cross-legged on a yoga mat in a softly lit room, surrounded by candles and a diffuser emitting mist..png";
import img3 from "@/assets/ProductDetails/A woman with a warm smile and long dark hair sitting in a cozy living room with soft lighting..png";
import scd_image from "@/assets/ProductDetails/A person sitting cross-legged on a yoga mat in a softly lit room, surrounded by candles and a diffuser emitting mist..png";
import product1 from "@/assets/ProductDetails/A bottle of premium Frankincense Essential Oil placed on a wooden table surrounded by green leaves and smooth stones..png";
import product2 from "@/assets/ProductDetails/A bottle of premium Frankincense Essential Oil placed on a wooden table surrounded by green leaves and smooth stones. (1).png";
import img4 from "@/assets/ProductDetails/A woman meditating peacefully on a yoga mat in a sunlit room filled with lush green plants and softly glowing candles..png";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import Rating from "./Rating";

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
      4, // paginationLimit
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

  return (
    <>
      <div className="bg-[#292E25] w-full">
        <div className="mx-auto lg:w-[75%] ">
          <div className="flex flex-col w-full pt-5 gap-5 ">
            <p className="text-[20px] font-['Averia'] px-4 lg:px-0 font-semibold text-[#D7E4DD]">
              Customer Reviews
            </p>

            <div className="flex flex-col md:flex-row items-center justify-between gap-3 h-auto md:h-[36px] px-4 lg:px-0 rounded-xl">
              <div className="flex items-center gap-3 w-full md:w-1/2 bg-[#CBAF7C12] rounded-xl px-4 h-[36px]">
                <img
                  src={icon_search}
                  alt="search"
                  className="h-[24px] w-[24px]"
                />
                <input
                  type="text"
                  placeholder="Search reviews..."
                  className="h-[36px] w-full bg-transparent text-[15px] text-[#CBAF7C] outline-none"
                />
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <p className="text-[15px] text-[#CBAF7C]">Sort By </p>
                <img src={sortBy_icon} alt="" />
              </div>
            </div>
            <div className="py-6">
              <Rating />
            </div>
            {/* Review 1 */}
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 px-4 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] text-[13px]">Aisha, Dubai</p>
                  <p className="text-[#D7E4DD]/60 text-[13px]">
                    Verified Buyer
                  </p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                This oil is spiritual magic!
              </p>
              <div className="flex gap-4 flex-wrap">
                <img
                  src={img1}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
                <img
                  src={img2}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
                <img
                  src={img3}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
              </div>
            </div>
            {/* Review 2 */}
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 px-4 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={scd_image} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] text-[13px]">Yusuf, Nairobi</p>
                  <p className="text-[#D7E4DD]/60 text-[13px]">
                    Essential Oil Enthusiast
                  </p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                The scent is divine and calming.
              </p>
            </div>
            {/* Review 3 */}
            <div className="flex flex-col border-b border-b-[#CBAF7C14] pb-6 px-4 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] text-[13px]">Fatima, Puntland</p>
                  <p className="text-[#D7E4DD]/60 text-[13px]">
                    Yoga Instructor
                  </p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                Perfect for meditation sessions.
              </p>
              <div className="flex gap-4 flex-wrap">
                <img
                  src={img4}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
              </div>
            </div>
            {/* Review 4 */}
            <div className="flex flex-col px-4 pb-6 gap-4">
              <div className="flex gap-4 items-center ">
                <img src={profile_icon} className="w-[36px] h-[36px]" alt="" />
                <div>
                  <p className="text-[#D7E4DD] text-[13px]">Omar, Mogadishu</p>
                  <p className="text-[#D7E4DD]/60 text-[13px]">
                    Natural Product Advocate
                  </p>
                </div>
              </div>
              <img src={raiting_star} alt="" className="w-[152px] h-[24px]" />
              <p className="text-[#D7E4DD] text-[15px]">
                A little goes a long way.
              </p>
              <div className="flex gap-4 flex-wrap">
                <img
                  src={product1}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
                <img
                  src={product2}
                  className="w-[96px] h-[96px] rounded-lg"
                  alt=""
                />
              </div>
            </div>

            <div className="pt-12">
              <p className="text-[36px] text-center font-['Averia'] text-[#CBAF7C]">
                Related <span className="text-[#CE9B33]"> Products</span>
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px] w-[95%] pb-20 mx-auto">
              {products.map((el) => (
                <Link key={el.id} className="hover:cursor-pointer block" to="">
                  <div className="w-full max-w-[380px] flex flex-col items-center mx-auto">
                    <img
                      className="w-full max-w-[309px] h-[280px] md:h-[300px] lg:h-[400px] rounded-2xl object-cover"
                      src={
                        // @ts-ignore
                        import.meta.env.VITE_APP_API_BASE_URL +
                        el?.productimage?.url
                      }
                      alt={el.Title}
                    />
                    <div className="w-full max-w-[260px] h-[155px] bg-white rounded-4xl mt-[-50px] shadow-lg flex flex-col items-center justify-center">
                      <div className="flex items-center justify-center pt-[10px] space-x-0">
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
                        <p className="text-[#A0A0A0]">
                          {"("}
                          {el.Rating}
                          {")"}
                        </p>
                      </div>
                      <div className="flex flex-col items-center justify-center space-y-2 text-center pt-[10px] px-4">
                        <p className="text-[20px] font-['Averia'] font-semibold">
                          {el.Title}
                        </p>
                        <p className="text-[14px] font-['Figtree']">
                          {el.Description}
                        </p>
                        <p className="text-[#794316] text-[16px] font-['Figtree'] font-[900]">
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
