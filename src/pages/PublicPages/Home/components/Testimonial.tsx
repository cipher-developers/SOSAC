

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Group12_img from "../../../../assets/Group 12.svg";
import Group13_img from "../../../../assets/Group 13.svg";
import Group14_img from "../../../../assets/Group 14.svg";
import slider_img from "../../../../assets/sliderIndicator.svg";
import right_arrow from "../../../../assets/Group 19.svg";
import left_arrow from "../../../../assets/Group 18.svg";
import { useRef } from "react";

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
];

const Testimonal = () => {
    const swiperRef = useRef<any>(null);
    return (
        <div>
        <div className="bg-[#292E25] min-h-[20vh] w-full flex flex-col items-center justify-center px-2 sm:px-4 text-center">
          <p className="text-[4vw] sm:text-[20px] font-medium text-[#CBAF7C]">
            Testimonials
          </p>
          <p className="w-full max-w-[700px] text-[7vw] sm:text-[32px] md:text-[46px] flex flex-col leading-tight mb-2 font-['Averia_Serif_Libre']">
            <span className="text-[#CE9B33] font-bold">SOME WORDS</span>
            <span className="text-[#CBAF7C]">FROM OUR CLIENTS</span>
          </p>
        </div>

        <div className="w-full min-h-[45vh] flex flex-col items-center justify-center relative">
          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              420: { slidesPerView: 1 },
              768:{ slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            pagination={{ clickable: true, el: ".swiper-pagination" }}
            className="w-full lg:w-[1280px] flex items-center justify-center"
            centeredSlides={false}
            loop={true}
          >
            {testimonials.map((item, idx) => (
              <SwiperSlide
                key={idx}
                className="flex items-center justify-center"
              >
                <div
                  style={{
                    width: "90vw",
                    maxWidth: "442px",
                    height: "275px",
                    borderRadius: "40px",
                    paddingTop: "30px",
                    paddingRight: "35px",
                    paddingBottom: "30px",
                    paddingLeft: "55px",
                    gap: "10px",
                    background: item.bg,
                    color: item.textColor,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                  }}
                  className="shadow-md"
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
          <div className="flex items-center w-full max-w-[400px] sm:max-w-[90%] justify-between p-4 sm:p-10 mt-4 gap-6">
            {/* Right arrow on left */}
            <div
              className="cursor-pointer"
              onClick={() => swiperRef.current && swiperRef.current.slideNext()}
            >
              <img
                src={right_arrow}
                alt="Right Arrow"
                className="w-[30px] sm:w-[40px]"
              />
            </div>
            {/* Slider indicator in center */}
            <img
              src={slider_img}
              alt="Slider"
              className="w-[60px] sm:w-[90px]"
            />
            {/* Left arrow on right */}
            <div
              className="cursor-pointer"
              onClick={() => swiperRef.current && swiperRef.current.slidePrev()}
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
    )
}

export default Testimonal;