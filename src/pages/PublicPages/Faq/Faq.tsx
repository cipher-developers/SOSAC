import SectionOne from "./SectionOne";
import Navbar from "../../../components/Navbar/Navbarbbb";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import SectionFour from "./SectionFour";
import Testimonial from "@/pages/PublicPages/Home/components/Testimonial";
import Footer from "../Home/components/Footer";
const Faq = () => {
  return (
    <>
      <Navbar />
      <SectionOne />
      <SectionTwo />
      <SectionFour />
      <SectionThree />
      <div className="bg-[#292E25] pt-24">
        <Testimonial />
      </div>
      <Footer />
    </>
  );
};

export default Faq;
