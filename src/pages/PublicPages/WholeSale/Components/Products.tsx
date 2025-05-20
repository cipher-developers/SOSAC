import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import logo1 from "@/assets/wholesale/itemColors.png";
import logo2 from "@/assets/wholesale/spring.png";
import product1 from "@/assets/wholesale/A 100ml amber glass bottle with a tamper-proof cap filled with golden frankincense oil placed on a rustic wooden surface..png";
import product2 from "@/assets/wholesale/A 50ml amber glass bottle of frankincense oil with a safety seal placed on a rustic wooden table surrounded by Boswellia leaves..png";
import product3 from "@/assets/wholesale/A large amber glass drum filled with frankincense oil placed on a rustic wooden surface..png";

const productList = [
  {
    img: product2,
    title: "50ml Bulk Bottle",
    price: "$25",
    badge: (
      <img src={logo1} alt="Wild Harvest" className="w-[60px] h-auto mt-2" />
    ),
  },
  {
    img: product1,
    title: "100ml Bulk Bottle",
    price: "$45",
    badge: <img src={logo2} alt="Spring" className="w-[28px] h-auto mt-2" />,
  },
  {
    img: product3,
    title: "1L Drum Packaging",
    price: "$400",
    badge: (
      <img src={logo1} alt="Wild Harvest" className="w-[60px] h-auto mt-2" />
    ),
  },
  {
    img: product2,
    title: "5L Drum Packaging",
    price: "$1800",
    badge: (
      <img src={logo1} alt="Wild Harvest" className="w-[60px] h-auto mt-2" />
    ),
  },
];

const Products = () => {
  return (
    <div className="w-full bg-[#292E25] py-10 px-2 flex flex-col items-center">
      <h2 className="text-[32px] md:text-[44px] font-bold font-['Averia'] text-[#CBAF7C] text-center mb-10">
        Our <span className="text-[#CE9B33]">Products</span>
      </h2>
      <div className="w-full max-w-7xl">
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          spaceBetween={32}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.1 },
            1024: { slidesPerView: 3.1 },
            1280: { slidesPerView: 4 },
          }}
          className="relative"
        >
          {productList.map((item, idx) => (
            <SwiperSlide key={idx}>
              <div
                className=" flex flex-col items-start "
                style={{ borderRadius: "18px" }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className=" object-cover mb-4"
                />
                <div className="text-white text-[15px] font-['Figtree'] mb-1">
                  {item.title}
                </div>
                <div className="text-[#CBAF7C] text-[15px] font-['Figtree'] mb-1">
                  {item.price}
                </div>
                {item.badge}
              </div>
            </SwiperSlide>
          ))}
          {/* Custom next arrow */}
          <div className="swiper-next absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10">
            <span className="bg-[#CE9B33] rounded-full w-8 h-8 flex items-center justify-center text-[#292E25] text-2xl font-bold shadow cursor-pointer">
              &rarr;
            </span>
          </div>
        </Swiper>
      </div>
    </div>
  );
};

export default Products;
