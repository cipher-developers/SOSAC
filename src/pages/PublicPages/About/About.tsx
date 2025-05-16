import Section from "./Section";
import Navbar from "../../../components/Navbar/Navbar";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import SectionFour from "./SectionFour";
import SectionFive from "./SectionFive";
import SectionSix from "./SectionSix";
import SectionSeven from "./SectionSeven";
import Footer from "../Home/components/Footer";
import Testimonal from "../Home/components/Testimonial";

const About = () => {
  return (
    <>
      <Navbar />
      <Section />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
      <div className="bg-[#292E25] py-10">
        <Testimonal />
      </div>
      <Footer />
    </>
  );
};

export default About;
