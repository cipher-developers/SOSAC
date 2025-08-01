import React, { useState } from "react";
import fst from "../../../assets/Support_img/2.png";
import sec from "../../../assets/Support_img/3.png";
import arrowImg from "../../../assets/Dashboard/arrow-right.png";
import { useSearchParams } from "react-router-dom";
import DonateModal from "../Payment/DonateModal";
import Successfull from "../Payment/Successfull";
import Failed from "../Payment/Failed";

const Sectiontwo = () => {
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
      <div className="max-w-6xl mx-auto p-4">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div className="rounded-lg overflow-hidden">
            <img
              alt="Happy school children sitting at desks in a classroom"
              className="w-full h-full object-cover"
              src={fst}
            />
          </div>
          <div className="p-4">
            <h1 className="text-4xl font-bold text-gray-800">
              Your Support Changes <br />{" "}
              <span className="text-brown-500">Lives in Somalia</span>
            </h1>
            <h2 className="text-2xl font-[Helvetica] text-gray-700 mt-6">
              One-Time Donation
            </h2>
            <p className="text-gray-600 mt-2">
              Fund urgent needs like food, medicine, or education.
            </p>
            <a
              href="#"
              onClick={toggleModal}
              className="bg-[#D5C0A9]  text-black font-[Helvetica] py-2 px-6 rounded-full mt-8 inline-flex items-center shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300"
            >
              Donate Now
              <img src={arrowImg} alt="" className="ml-2" />
            </a>

            {showmodal && <DonateModal onClose={toggleModal} />}
            {status == "success" && <Successfull />}
            {status == "cancel" && <Failed />}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="p-4 md:order-2">
            <div className="rounded-lg overflow-hidden">
              <img
                alt="A healthcare worker wearing a mask and gloves holds cash and a receipt"
                className="w-full h-full object-cover"
                src={sec}
              />
            </div>
          </div>
          <div className="p-4 md:order-1">
            <h1 className="text-4xl font-bold text-gray-800">
              Sustain <span className="text-brown-500">Life-Changing</span>
              <br /> Work in Somalia
            </h1>
            <h2 className="text-lg font-medium text-gray-600 mt-2">
              Monthly Giving
            </h2>
            <div className="mt-6 space-y-4">
              <div>
                <h3 className="font-bold text-gray-800">
                  1. Predictable Impact:
                </h3>
                <p className="text-gray-600">
                  Recurring donations let us plan ahead, ensuring health clinics
                  stay stocked, schools remain open, and farmers receive seeds
                  before each planting season.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">2. Cost-Effective:</h3>
                <p className="text-gray-600">
                  Monthly gifts reduce administrative costs meaning more of your
                  contribution goes directly to communities.
                </p>
              </div>
            </div>
            <button className="bg-[#D5C0A9]  text-black font-[Helvetica] py-2 px-6 rounded-full mt-8 inline-flex items-center shadow-lg hover:shadow-[#c2ac97]/60 transition duration-300">
              Become a Monthly Donor{" "}
              <span className="material-icons ml-2">
                {" "}
                <img src={arrowImg} alt="" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
