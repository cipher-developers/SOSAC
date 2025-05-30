import header_shop_arrow from "../../../../assets/east.svg";
// import blog_1 from "@/assets/blog1.png";
// import blog_2 from "@/assets/blog2.png";
// import blog_3 from "@/assets/blog3.jpg";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useState } from "react";
import { Blog, BlogService } from "@generated/index";
import { toast } from "react-toastify";

// const blogCards = [
//   {
//     img: blog_1,
//     title: "5 Reasons to Switch to Natural Skincare",
//     desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
//     date: "06 Nov 2035, 03:00 PM",
//   },
//   {
//     img: blog_2,
//     title: "The Man's Guide to Preventing Premature Aging",
//     desc: "I use Lubaan oil every morning—it grounds me.",
//     date: "23 Nov 2035, 05:20 PM",
//   },
//   {
//     img: blog_3,
//     title: "How to Build a Sustainable Grooming Routine",
//     desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
//     date: "31 Nov 2035, 09:20 PM",
//   },
//   {
//     img: blog_1,
//     title: "5 Reasons to Switch to Natural Skincare",
//     desc: "Lubaan oil is my daily ritual – a drop on my wrists feels like a prayer to my Somali ancestors.",
//     date: "06 Nov 2035, 03:00 PM",
//   },
//   {
//     img: blog_2,
//     title: "The Man's Guide to Preventing Premature Aging",
//     desc: "I use Lubaan oil every morning—it grounds me.",
//     date: "23 Nov 2035, 05:20 PM",
//   },
//   {
//     img: blog_3,
//     title: "How to Build a Sustainable Grooming Routine",
//     desc: "My anxiety melts away with Lubaan’s earthy aroma. It’s like therapy in a bottle.",
//     date: "31 Nov 2035, 09:20 PM",
//   },
// ];

const ThirdSubsection = () => {
  const [blog, setBlog] = useState<Blog[]>([]);

  useEffect(() => {
    BlogService.getBlogs(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      "*"
    )
      .then((res) => {
        if (res.data?.length) {
          setBlog(res.data);
        }
      })
      .catch(() => toast.error("Failed to fetch blogs"));
  }, []);

  console.log(blog);
  return (
    <div className="bg-[#292E25] ">
      <div className="bg-[#CBAF7C] w-full py-16 flex flex-col items-center rounded-t-[80px] ">
        {/* Top Text Section */}
        <div className="text-center mb-10">
          <p className="text-[20px] font-[400] font-['Figtree'] text-[#223422]">
            BLOGS
          </p>
          <p className="text-[46px] text-[#794316] font-[700] font-['Averia']">
            RELATED TOPICS
          </p>
        </div>

        {/* Blog Cards Swiper */}
        <div className="w-full flex flex-col items-center justify-center mb-10">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            loop={true}
            spaceBetween={10}
            breakpoints={{
              400: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1080: { slidesPerView: 2.75 },
            }}
            pagination={{
              clickable: true,
              el: ".blog-swiper-pagination",
            }}
            className="w-full "
          >
            {blog.map((card, idx) => (
              <SwiperSlide
                key={idx}
                className="flex justify-center px-4 lg:px-0"
              >
                <Link to={`/blog/`} className="w-full ">
                  <div className="bg-[#CBAF7C] lg:ml-10   rounded-[24px] flex flex-col p-0 shadow-none">
                    <img
                      src={
                        // @ts-ignore

                        import.meta.env.VITE_APP_API_BASE_URL +
                        card?.blogimg?.url
                      }
                      alt="Blog-images"
                      className="rounded-[24px] w-full lg:w-[486px] h-[290px] object-cover"
                    />
                    <div className=" py-4 flex flex-col gap-2 min-h-[140px] lg:w-[486px] text-left">
                      <h2 className="text-[18px] md:text-[20px] font-[700] font-['Figtree'] text-[#292E25] mb-1">
                        {card.Title}
                      </h2>
                      <p className="text-[#292E25] text-[18px] font-['Figtree'] font-[500] mb-1">
                        {card.Description}
                      </p>
                      <p className="text-[#292E25] text-[16px] font-['Figtree'] font-[400] opacity-70">
                        {card.publishedAt}
                      </p>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Custom pagination dots must be outside Swiper */}
          <div className="blog-swiper-pagination flex justify-center mt-6"></div>
        </div>

        {/* Button */}
        <Link to={"/blog"}>
          <button className="w-[240px] h-[56px] bg-[#794316] text-[#CBAF7C] rounded-[10px] font-Archivo flex items-center justify-center gap-2  text-[20px] font-['Figtree'] hover:cursor-pointer">
            Explore More
            <img src={header_shop_arrow} alt="" />
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ThirdSubsection;
