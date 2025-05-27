import SectionOne from "./SectionOne";
import Navbar from "../../../components/Navbar/Navbar";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import Footer from "../Home/components/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Blog, BlogService } from "@generated/index";
import { toast } from "react-toastify";

const BlogDetails = () => {
  window.scrollTo(0, 0);
  const { id } = useParams();
  const newid = id + "?populate=*";
  const [blogs, getBlogsDetails] = useState<Blog | undefined>(undefined);

  useEffect(() => {
    if (id) {
      // @ts-ignore
      BlogService.getBlogsId(newid)
        .then((el) => {
          if (el) {
            getBlogsDetails(el.data);
          }
        })
        .catch(() => toast.error("Blogs Details colud not fetch"));
    } else toast.error("Could not find blog id");

    return () => {};
  }, []);

  console.log(blogs);
  return (
    <>
      <Navbar />
      {/* {blogs && <SectionOne blogdata={blogs} />}
      {blogs && <SectionTwo blogs={blogs} />} */}
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <Footer />
    </>
  );
};

export default BlogDetails;
