import Navbar from "../../../components/Navbar/Navbar";
import Banner from "./Components/Banner";
import Footer from "../Home/components/Footer";
import ContactForm from "./Components/ContactForm";
const ContactUs = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <div className="bg-[#292E25]">
        <ContactForm />
      </div>
      <div className="relative mt-[530px]  lg:mt-[530px] md:mt-[390px]  bottom-0 w-full">
        <Footer />
      </div>
    </>
  );
};
export default ContactUs;
