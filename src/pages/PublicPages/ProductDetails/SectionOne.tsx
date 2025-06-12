import header_top_img from "@/assets/Ellipse 1.svg";
import arrow_icon from "../../../assets/Blog-details_img/Group 19.png";
import bottom_top_img from "../../../assets/ProductDetails/Ellipse 2.svg";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Product, ProductService } from "@generated/index";
import { toast } from "react-toastify";
import { Star } from "lucide-react";

const quantities = ["10ml", "30ml", "Bulk"];

const SectionOne = () => {
  const [selectedQty, setSelectedQty] = useState("10ml");
  const { id } = useParams();
  const newID = id + "?populate=*";
  console.log(newID);
  const [product, setProduct] = useState<Product | undefined>(undefined);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      // @ts-ignore
      ProductService.getProductsId(newID)
        .then((el) => {
          if (el) {
            setProduct(el.data);
          }
        })
        .catch(() => toast.error("Failed to fetch product"));
    } else {
      toast.error("Could not find product id");
    }
    return () => {};
  }, [id]);

  // console.log(product);

  const handleCartdata = () => {
    const existingCart = JSON.parse(localStorage.getItem("cartitem") || "[]");

    if (product) {
      const updatedCart = [...existingCart, product];
      localStorage.setItem("cartitem", JSON.stringify(updatedCart));
      toast.success("Item added to cart");
    } else {
      toast.error("Product not loaded yet");
    }
  };

  return (
    <>
      <div className="w-full bg-[#292E25] min-h-screen">
        {/* Only this wrapper is relative for the images */}
        <div className="relative w-full">
          <div>
            <img
              src={header_top_img}
              className="lg:h-[500px] absolute top-[-95.73px] right-0"
              alt=""
            />
          </div>
          <div>
            <img
              src={bottom_top_img}
              className="lg:h-[584.73px] lg:w-[900px] absolute lg:top-[495.73px] top-[400.73px] left-0"
              alt=""
            />
          </div>
        </div>
        <div className="w-full bg-[#292E25] pb-10 pt-30">
          <div className="max-w-[1280px] mx-auto pb-5">
            <div className="flex gap-3 py-2 justify-start">
              <Link to="/product">
                <img
                  src={arrow_icon}
                  alt="Go Back"
                  className="cursor-pointer z-50"
                />
              </Link>
              <button className="text-[20px] z-50 font-['Figtree'] text-white">
                Product Detail
              </button>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-8 w-full max-w-[1300px] m-auto px-2">
            <div className="w-full lg:w-auto flex-shrink-0 z-100">
              <img
                // @ts-ignore
                src={
                  import.meta.env.VITE_APP_API_BASE_URL +
                  product?.productimage.url
                }
                alt=""
                className="w-full max-w-[1280px] h-auto md:h-auto lg:h-[725px]  lg:w-[609px] rounded-3xl object-cover"
              />
            </div>
            <div className="w-full max-w-full lg:max-w-[620px] flex flex-col gap-4 pt-8 text-white">
              <div className="flex justify-between items-center">
                <p className="text-[#CE9B33] text-[24px] z-50 md:text-[36px] flex uppercase tracking-wide">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={
                        product?.Rating && i < product.Rating
                          ? "#FFC94A"
                          : "none"
                      }
                      color="#FFC94A"
                      strokeWidth={1}
                    />
                  ))}
                  <span className="text-[14px] md:text-[16px] mb-3 ml-2 font-['Figtree'] text-[#A0A0A0]">
                    {"("}
                    {product?.Rating || 0}
                    {")"}
                  </span>
                </p>
                <p className="text-[24px] md:text-[36px] font-[900] z-50 font-['Figtree'] text-[#CE9B33]">
                  {"$"}
                  {product?.Price || 0}
                  {".00"}
                </p>
              </div>
              <p className="text-[20px] md:text-[28px] lg:text-[48px] z-50 font-['Averia'] text-[#CBAF7C] font-semibold leading-tight">
                {product?.Title || ""}
              </p>
              <p className="text-[16px] md:text-[20px] lg:text-[24px] z-50 w-full md:w-[323px] font-['Figtree'] text-white">
                {product?.Description || ""}
              </p>
              <div className="flex flex-col mt-6 gap-4">
                <div className="w-full lg:w-[560px] flex flex-wrap z-50 gap-3 text-center">
                  {quantities.map((qty) => (
                    <button
                      key={qty}
                      className={`border flex-1 min-w-[100px] lg:w-[181px] font-['Outfit'] rounded-xl p-2 transition ${
                        selectedQty === qty
                          ? " bg-[#CBAF7C2B] border-[#CBAF7C] text-[#CBAF7C]"
                          : "text-[#CBAF7C] bg-transparent border-[#CBAF7C] hover:text-white hover:bg-[#CE9B33] hover:border-[#CE9B33]"
                      }`}
                      onClick={() => setSelectedQty(qty)}
                      type="button"
                    >
                      {qty}
                    </button>
                  ))}
                </div>
                <div className="w-full lg:w-[560px] flex flex-col gap-3 text-center pt-10">
                  <Link to={`/cart`}>
                    <p
                      className="border w-full rounded-xl text-[16px] p-2 z-50 font-['Figtree'] bg-[#CBAF7C] text-[#020402]"
                      onClick={handleCartdata}
                    >
                      Add to Cart
                    </p>
                  </Link>
                  <p className="border font-['Figtree'] text-[15px] w-full z-50 rounded-xl p-2 text-[#CBAF7C]">
                    Buy now
                  </p>
                </div>
                <div className="w-full lg:w-[560px] flex flex-col gap-8 pt-10">
                  <div className="border-t-[#91B6A233] border-t pt-4">
                    <p className="text-[15px] text-[#D7E4DD] font-['Figtree'] ">
                      Wild-Harvested in Somalia
                    </p>
                    <p className="text-[15px] text-[#D7E4DD] font-['Figtree']">
                      Premium Frankincense Essential Oil
                    </p>
                  </div>
                  <div className="border-t-[#91B6A233] border-t pt-4">
                    <p className="text-[15px] text-[#D7E4DD] font-['Figtree']">
                      Product Details
                    </p>
                    <p className="text-[15px] text-[#D7E4DD] font-['Figtree']">
                      100% Pure, 10ml
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionOne;
