import header_shop_arrow from "../../../../assets/east.svg";
import blog_1 from "../../../../assets/blog_1.svg";
import blog_2 from "../../../../assets/blog_2.svg";
import blog_3 from "../../../../assets/blog_3.svg";
import group_24 from "../../../../assets/Group 2441.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const blogCards = [
  {
    img: blog_1,
    title: "5 Reasons to Switch to Natural Skincare",
    desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
    date: "06 Nov 2035, 03:00 PM",
  },
  {
    img: blog_2,
    title: "The Man's Guide to Preventing Premature Aging",
    desc: "I use Lubaan oil every morning—it grounds me.",
    date: "23 Nov 2035, 05:20 PM",
  },
  {
    img: blog_3,
    title: "How to Build a Sustainable Grooming Routine",
    desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
    date: "31 Nov 2035, 09:20 PM",
  },
  {
    img: blog_1,
    title: "5 Reasons to Switch to Natural Skincare",
    desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
    date: "06 Nov 2035, 03:00 PM",
  },
  {
    img: blog_2,
    title: "The Man's Guide to Preventing Premature Aging",
    desc: "I use Lubaan oil every morning—it grounds me.",
    date: "23 Nov 2035, 05:20 PM",
  },
  {
    img: blog_3,
    title: "How to Build a Sustainable Grooming Routine",
    desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
    date: "31 Nov 2035, 09:20 PM",
  },
];

const ThirdSubsection = () => {
  return (
    <>
      <div className="bg-[#CBAF7C] w-full py-16 flex flex-col items-center">
        {/* Top Text Section */}
        <div className="text-center mb-10">
          <p className="text-[20px] font-bold text-[#223422]">BLOGS</p>
          <p className="text-[46px] text-[#794316] font-bold">RELATED TOPICS</p>
        </div>

        {/* Blog Cards Swiper */}
        <div className="w-full flex flex-col items-center justify-center mb-10">
          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            breakpoints={{
              400: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1080: { slidesPerView: 3 },
            }}
            pagination={{
              clickable: true,
              el: ".blog-swiper-pagination",
            }}
            className="w-full max-w-[1200px]"
          >
            {blogCards.map((card, idx) => (
              <SwiperSlide
                key={idx}
                className="flex justify-center md:justify-start"
              >
                <div className="bg-[#fff0] w-[90vw] max-w-[320px] md:w-[370px] lg:w-[370px] rounded-[24px] flex flex-col p-0">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="rounded-t-[24px] w-full h-[180px] object-cover"
                  />
                  <div className="bg-[#CBAF7C] rounded-b-[24px] px-6 py-4 flex flex-col gap-2 min-h-[140px]">
                    <h2 className="text-[18px] md:text-[20px] font-semibold text-[#292E25] mb-1">
                      {card.title}
                    </h2>
                    <p className="text-[#292E25] text-[15px] mb-1">
                      {card.desc}
                    </p>
                    <p className="text-[#292E25] text-[13px] opacity-70">
                      {card.date}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Custom pagination dots must be outside Swiper */}
          <div className="blog-swiper-pagination flex justify-center mt-6"></div>
        </div>

    

        {/* Button */}
        <button className="w-[180px] h-[40px] bg-[#794316] text-[#CBAF7C] rounded-[10px] font-Archivo flex items-center justify-center gap-2 border border-[#223422] text-[18px]">
          Explore More
          <img src={header_shop_arrow} alt="" />
        </button>
      </div>
    </>
  );
};

export default ThirdSubsection;