import Navbar from "../../../components/Navbar/Navbar";
import Banner from "./Components/Banner";
import Gardians from "./Components/Gardians";
import Promices from "./Components/Promices";
import ProtectingForest from "./Components/ProtectingForest";
import Benefits from "./Components/Benefits";
import Motivation from "./Components/Motivation";
import Testimonal from "../Home/components/Testimonial";
import Footer from "../Home/components/Footer";
const Sustainability = () => {
    return (
        <div>
            <Navbar />
            <Banner />
            <Gardians />
            <Promices />
            <ProtectingForest />
            <Benefits />
            <Motivation />
            <div className="bg-[#292E25] pt-10">

            <Testimonal />
            </div>
            <Footer />
            
        </div>
    );
}
export default Sustainability;