import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Group12_img from "../../../../assets/Group 12.svg";
import Group13_img from "../../../../assets/Group 13.svg";
import Group14_img from "../../../../assets/Group 14.svg";
import right_arrow from "../../../../assets/Group 19.svg";
import left_arrow from "../../../../assets/Group 18.svg";
import { useRef, useState } from "react";
import leaf from "@/assets/About_img/leaf (1).png";

const testimonials = [
  {
    img: Group12_img,
    name: "Sukarya Masiony",
    text: "Frankincense is woven into our rituals, medicine, and daily life.",
    bg: "#CBAF7C",
    textColor: "#223422",
    subTextColor: "#223422",
  },
  {
    img: Group13_img,
    name: "Sarah",
    text: "Frankincense is woven into our rituals, medicine, and daily life.",
    bg: "#794316",
    textColor: "#fff",
    subTextColor: "#BEBEBE",
  },
  {
    img: Group14_img,
    name: "Michael",
    text: "Frankincense is woven into our rituals, medicine, and daily life.",
    bg: "#CBAF7C",
    textColor: "#223422",
    subTextColor: "#223422",
  },
  {
    img: Group14_img,
    name: "Michael",
    text: "Frankincense is woven into our rituals, medicine, and daily life.",
    bg: "#CBAF7C",
    textColor: "#223422",
    subTextColor: "#223422",
  },
];

const Testimonal = () => {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Helper to get Swiper instance robustly
  const getSwiper = () =>
    swiperRef.current?.swiper || swiperRef.current || null;

  // Custom pagination dots (matches image 1)
  const CustomPagination = () => (
    <div className="flex items-center gap-2 flex-row-reverse">
      {testimonials.map((_, i) => (
        <span
          key={i}
          className={`transition-all duration-200 block`}
          style={{
            width: i === activeIndex ? 63 : 20,
            height: 8,
            borderRadius: 6,
            background: i === activeIndex ? "#CE9B33" : "#CBAF7C",
            opacity: i === activeIndex ? 1 : 0.5,
            display: "inline-block",
            marginLeft: i !== 0 ? 12 : 0, // Use marginLeft for reverse
            marginRight: 0,
          }}
        ></span>
      ))}
    </div>
  );

  return (
    <div className="bg-[#292E25]">
      <div className="relative">
        <img
          src={leaf}
          alt=""
          className=" absolute top-[-80px] w-[510px] z-0 h-[510px]"
        />
      </div>
      <div className=" min-h-[20vh] w-full flex flex-col items-center justify-center px-2 sm:px-4 text-center">
        <p className="text-[4vw] sm:text-[20px] font-[400] font-['Figtree'] text-[#CBAF7C]">
          Testimonials
        </p>
        <p className="w-full max-w-[700px] text-[7vw] sm:text-[32px] md:text-[48px] flex flex-col leading-tight mb-12 font-['Averia'] font-[700] pt-3">
          <span className="text-[#CE9B33] font-bold">SOME WORDS</span>
          <span className="text-[#CBAF7C]">FROM OUR CLIENTS</span>
        </p>
      </div>

      <div className="w-full flex flex-col items-center  justify-center relative">
        <Swiper
          modules={[Pagination]}
          spaceBetween={-16}
          slidesPerView={1}
          breakpoints={{
            420: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => {
            // Swiper's realIndex supports looping
            setActiveIndex(swiper.realIndex);
          }}
          className="w-full lg:w-[77%] flex  items-center justify-center"
          centeredSlides={false}
          loop={true}
        >
          {testimonials.map((item, idx) => (
            <SwiperSlide key={idx} className="flex items-center justify-center">
              <div
                className={`
                  rounded-[40px] pt-[30px] pr-[35px] pb-[30px] pl-[55px] gap-[10px] 
                  flex flex-col items-start justify-start shadow-md lg:h-[275px] lg:w-[442px]
                `}
                style={{
                  background: item.bg,
                  color: item.textColor,
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-[40px] h-[40px] rounded-full object-cover mb-2"
                />
                <p
                  className="text-[15px] md:text-[16px] lg:text-[17px] font-normal mb-4 leading-snug"
                  style={{ color: item.textColor }}
                >
                  {item.text}
                </p>
                <p
                  className="text-[13px] md:text-[14px] lg:text-[15px] font-light"
                  style={{ color: item.subTextColor }}
                >
                  {item.name} -
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Custom slider indicator and arrows below cards */}
        <div className="flex items-center w-full max-w-[77%] justify-between py-4 lg:pr-4 sm:py-10 mt-4 gap-6">
          {/* Right arrow on left */}
          <div
            className="cursor-pointer"
            onClick={() => getSwiper()?.slideNext()}
          >
            <img
              src={right_arrow}
              alt="Right Arrow"
              className="w-[30px] sm:w-[40px]"
            />
          </div>
          {/* Custom Pagination */}
          <CustomPagination />
          {/* Left arrow on right */}
          <div
            className="cursor-pointer"
            onClick={() => {
              getSwiper()?.slidePrev();
            }}
          >
            <img
              src={left_arrow}
              alt="Left Arrow"
              className="w-[30px] sm:w-[40px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonal;
