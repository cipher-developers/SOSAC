import Navbar from "@/components/Navbar/Navbar";
import Banner from "./Components/Banner";
import Ethicaloil from "./Components/Ethicaloil";
import Ourvalue from "./Components/Ourvalue";
import Products from "./Components/Products";
import ProductSpecification from "./Components/ProductSpecification";
import Inquiryform from "./Components/Inquiryform";
import Companylogos from "./Components/Companylogos";
import Benefits from "./Components/Benefits";
import EthicalSource from "./Components/EthicalSource";
import Testimonal from "@/pages/PublicPages/Home/components/Testimonial";
import Footer from "@/pages/PublicPages/Home/components/Footer";
const Wholesale: React.FC = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Ethicaloil />
      <Ourvalue />
      <Products />
      <ProductSpecification />
      <Inquiryform />
      <Companylogos />
      <Benefits />
          <EthicalSource />
          <div className="bg-[#292E25] pt-16">
              
      <Testimonal />
          </div>
      <Footer />
    </>
  );
};
export default Wholesale;
