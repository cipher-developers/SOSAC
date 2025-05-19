import { useEffect } from "react";
import blog_1 from "../../../assets/Blog_img/blog_1.png";
import left_arrow from "../../../assets/Group 18.svg";
import right_arrow from "../../../assets/Group 19.svg";
import { Link } from "react-router-dom";
import { BlogService } from "@generated/index";
import { toast } from "react-toastify";

const SectionTwo = () => {
  // const [blog, setBlog] = useState([]);

  useEffect(() => {
    BlogService.getBlogs()
      .then((res) => console.log(res))
      .catch(() => toast.error("Failed to fetch blogs"));

    return () => {};
  }, []);

  // console.log(blog);

  return (
    <>
      <div className="bg-[#223422] w-full pt-30">
        <div className="w-[80%] h-full flex flex-col items-center justify-center mx-auto pt-[40px] ">
          <div className="w-full flex justify-center px-4 py-12">
            <div className="text-center max-w-[867px]">
              <p className="text-[32px] md:text-[36px] text-[#CBAF7C] font-averia">
                Insights, Trends, and
                <span className="text-[#CE9B33] "> Tips</span>
                <p className="text-white mt-2">Stay Informed</p>
              </p>
              <p className="max-w-[570px] mx-auto text-[16px] md:text-[18px] mt-4 text-white ">
                Explore our blog for the latest industry trends, expert advice,
                and valuable insights to help your business thrive.
              </p>
            </div>
          </div>
          <div className="w-full px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-w-[1350px] mx-auto">
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
              <Link
                to="/blog-detail"
                className="w-full h-[333px] border flex flex-col gap-5 no-underline hover:cursor-pointer"
              >
                <img
                  src={blog_1}
                  alt=""
                  className="w-full h-[180px] object-cover rounded-2xl"
                />
                <div className="flex flex-col gap-2 px-2">
                  <p className="text-[17px] text-white">
                    5 Science-Backed Benefits of Frankincense Essential Oil
                  </p>
                  <p className="text-[#CE9B33] text-[13px]">Wellness</p>
                  <p className="text-white/60 text-[13px]">October 10, 2023</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="mb-20 flex justify-end ">
            <div className="w-[300px] h-[40px] rounded-[10px] mt-20 font-Archivo flex items-end justify-between px-3 bg-[#223422]">
              <img src={right_arrow} alt="Previous" className="w-8 h-8" />
              <div className="flex gap-6">
                <p className="w-8 h-8 flex items-center justify-center bg-[#CBAF7C] text-white rounded-full text-sm">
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
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
