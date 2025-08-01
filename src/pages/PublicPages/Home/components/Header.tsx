import { useState } from "react";
import header_shop_arrow from "../../../../assets/Dashboard/arrow-right.png";
import dashboard_img from "../../../../assets/Dashboard/Dashboard.png";
import DonateModal from "../../Payment/DonateModal";
import { useSearchParams } from "react-router-dom";
import Successfull from "../../Payment/Successfull";
import Failed from "../../Payment/Failed";

const Header = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  console.log(status);
  const [showmodal, setShowmodal] = useState(false);
  const toggleModal = (e) => {
    e.preventDefault(); // prevent default <a> behavior
    setShowmodal((prev) => !prev); // toggle true/false
  };
  return (
    <>
      <div className="container mx-auto p-14">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <div className="w-full md:w-1/1 pr-8 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl  text-gray-800 font-[Helvetica] leading-tight">
              Empowering Communities in Somalia through Direct Action and Global
              Partnerships.
            </h1>
          </div>
          <div className="w-full md:w-1/3 text-right md:text-left">
            <p className="text-gray-600 mb-15 font-[Helvetica]">
              Connecting international support with local solutions to create
              lasting impact.
            </p>
            <a
              href="#"
              onClick={toggleModal}
              className="inline-flex items-center w-[300px] m-auto cursor-pointer justify-center bg-[#D5C0A9] text-gray-800 font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
            >
              Donate Now
              <img src={header_shop_arrow} alt="" className="ml-2" />
            </a>

            {showmodal && <DonateModal onClose={toggleModal} />}
            {status == "success" && <Successfull />}
            {status == "cancel" && <Failed />}
          </div>
        </div>
        <div className="mt-12">
          <img
            alt="A man in a blue shirt shaking hands with a smiling man in a brown shirt, with two women smiling in the background in a village setting."
            className="w-full h-auto rounded-xl shadow-lg"
            src={dashboard_img}
          />
        </div>
      </div>
    </>
  );
};

export default Header;
