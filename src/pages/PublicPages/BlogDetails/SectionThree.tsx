import { toast } from "react-toastify";
// import blog_1 from "../../../assets/Blog_img/blog_1.png";
import { Blog, BlogService } from "@generated/index";
import { useEffect, useState } from "react";

const SectionThree = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    BlogService.getBlogs(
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
          setBlogs(el.data);
        }
      })
      .catch(() => toast.error("Failed to fetch products"));

    return () => {};
  }, []);
  return (
    <>
      <div className="bg-[#292E25] w-full pb-10">
        <div className="w-[80%] h-full flex flex-col items-center justify-center mx-auto pt-[40px] ">
          <div className="w-full flex justify-center px-4 py-12">
            <div className="text-center max-w-[867px]">
              <p className="text-[48px] md:text-[36px] text-[#CBAF7C] font-['Averia'] font-[400]">
                Related
                <span className="text-[#CE9B33] "> Topics blog</span>
              </p>
            </div>
          </div>
          <div className="w-full px-4">
            <div
              className="
                grid 
                grid-cols-2
                md:grid-cols-2
                lg:grid-cols-4
                gap-5
                mx-auto
              "
            >
              {blogs.map((data, index) => {
                return (
                  <div
                    key={index}
                    className="w-full h-[333px] flex flex-col gap-5"
                  >
                    <img
                      src={
                        // @ts-ignore

                        import.meta.env.VITE_APP_API_BASE_URL +
                        data?.blogimg.url
                      }
                      alt=""
                      className="w-[296px] h-[225px] object-cover rounded-2xl"
                    />
                    <div className="flex flex-col gap-2">
                      <p className="text-[17px] text-white font-['Averia'] font-[400]">
                        {data.Description}
                      </p>
                      <p className="text-[#CE9B33] font-['Figtree'] font-[500] text-[13px]">
                        {data.Title}
                      </p>
                      <p className="text-white/60 font-['Figtree'] font-[400] text-[13px]">
                        {data.publishedAt
                          ? new Date(data.publishedAt).toLocaleDateString(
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionThree;
