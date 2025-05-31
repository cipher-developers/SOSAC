import { useEffect, useState } from "react";
import left_arrow from "../../../assets/Group 18.svg";
import right_arrow from "../../../assets/Group 19.svg";
import { Link } from "react-router-dom";
import { Blog, BlogService } from "@generated/index";
import { toast } from "react-toastify";

const SectionTwo = () => {
  const [blog, setBlog] = useState<Blog[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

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

  const totalPages = Math.ceil(blog.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedBlogs = blog.slice(startIndex, endIndex);

  return (
    <>
      <div className="bg-[#292E25] w-full pt-30">
        <div className="w-[80%] h-full flex flex-col items-center justify-center mx-auto pt-[40px] ">
          <div className="w-full flex justify-center px-4 py-12">
            <div className="text-center max-w-3xl">
              <p
                className="text-[32px] md:text-[48px] text-[#CBAF7C] font-['Averia']"
                style={{ lineHeight: "56px" }}
              >
                Insights, Trends,{" "}
                <span className="text-white">
                  and
                  <br />
                </span>
                <span className="text-white mt-2 block">
                  <span className="text-[#CE9B33]"> Tips </span> - Stay Informed
                </span>
              </p>

              <p className="max-w-lg mx-auto text-[16px] font-['Figtree'] mt-4 text-white ">
                Explore our blog for the latest industry trends, expert advice,
                and valuable insights to help your business thrive.
              </p>
            </div>
          </div>

          {/* Blog Cards */}
          <div className="w-full px-4">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-w-[1350px] mx-auto">
              {paginatedBlogs.map((item, index) => (
                <Link
                  key={index}
                  to={`/blog-detail/${item.documentId}`}
                  className="w-full h-[333px] flex flex-col gap-5 no-underline hover:cursor-pointer"
                >
                  <img
                    src={
                      // @ts-ignore
                      import.meta.env.VITE_APP_API_BASE_URL + item?.blogimg?.url
                    }
                    alt="Blog"
                    className="w-[296px] h-[225px] object-cover rounded-2xl"
                  />
                  <div className="flex flex-col gap-2 px-2">
                    <p className="text-[17px] text-white font-['Averia']">
                      {item?.Description || "Item Description"}
                    </p>
                    <p className="text-[#CE9B33] text-[13px] font-['Figtree']">
                      {item?.Title || "Title"}
                    </p>
                    <p className="text-white/60 text-[13px] font-['Figtree']">
                      {item.publishedAt
                        ? new Date(item.publishedAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "Date not available"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="mb-20 mt-10 flex justify-center lg:justify-end w-full">
            <div className="w-auto min-w-[300px] h-[40px] rounded-[10px] font-Archivo flex items-center justify-center px-3 bg-[#292E25] gap-5">
              <img
                src={right_arrow}
                alt="Previous"
                className={`w-8 h-8 cursor-pointer ${
                  currentPage === 1 ? "opacity-30 cursor-not-allowed" : ""
                }`}
                onClick={() =>
                  currentPage > 1 && setCurrentPage(currentPage - 1)
                }
              />
              <div className="flex gap-5">
                {Array.from({ length: totalPages }, (_, index) => (
                  <p
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-8 h-8 flex items-center justify-center rounded-full text-sm cursor-pointer ${
                      currentPage === index + 1
                        ? "bg-[#794316] text-white"
                        : "bg-[#223422] border border-[#CBAF7C] text-white"
                    }`}
                  >
                    {index + 1}
                  </p>
                ))}
              </div>
              <img
                src={left_arrow}
                alt="Next"
                className={`w-8 h-8 cursor-pointer ${
                  currentPage === totalPages
                    ? "opacity-30 cursor-not-allowed"
                    : ""
                }`}
                onClick={() =>
                  currentPage < totalPages && setCurrentPage(currentPage + 1)
                }
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTwo;
