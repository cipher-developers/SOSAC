import Navbar from "../../../components/Navbar/Navbar";
import Allnatural from "./components/Allnatural";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SecondSubsection from "./components/SecondSubsection";
import Section from "./components/Section";
import Sub_section from "./components/Subsection";
import ThirdSubsection from "./components/ThirdSubsection";

const Home = () => {
  return (
    <div className="max-w-[1440px] mx-auto">
      <Navbar />
      <Header />
      <Section />
      <Sub_section />
      <Allnatural />
      <SecondSubsection />
      <ThirdSubsection />
      <Footer />
    </div>
  );
};

export default Home;
