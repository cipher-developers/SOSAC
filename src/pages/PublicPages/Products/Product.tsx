import SectionOne from "./SectionOne";
import Navbar from "../../../components/Navbar/Navbar";
import SectionTwo from "./SectionTwo";
import Testimonal from "@/pages/PublicPages/Home/components/Testimonial";
import Footer from "../Home/components/Footer";

const Product = () => {
  return (
    <>
      <Navbar />
      <SectionOne />
      <SectionTwo />
      <div>
        <div className="bg-[#292E25] pt-10">
          <Testimonal />
        </div>
      </div>
     
      <Footer />
    </>
  );
};

export default Product;
