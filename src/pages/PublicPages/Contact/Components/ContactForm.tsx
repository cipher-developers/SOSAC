import email from "@/assets/Contactus/mail.svg";
import location from "@/assets/Contactus/location.svg";
import icon from "@/assets/wholesale/icon.png";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const ContactForm = () => {
  const [phone, setPhone] = useState("");
 

  return (
    <div className="flex relative items-center justify-center bg-[#292E25] pt-4 mb-8">
      <form className="lg:w-full w-[80%] absolute top-[-180px] z-20 max-w-7xl bg-[#223422] md:pt-6 sm:mt-8 mt-16 pt-4 rounded-3xl overflow-hidden">
        {/* Two column layout for name fields */}
        <div className="flex flex-col md:flex-row gap-4 px-6 mb-4">
          <div className="flex-1">
            <label
              htmlFor="firstName"
              className="block text-white text-[14px] mb-2 font-['Figtree']"
            >
              First name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              placeholder="Enter your first name..."
              className="w-full bg-[#223422] text-white border hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="lastName" className="block text-white text-sm mb-2">
              Last name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Enter your last name..."
              className="w-full bg-[#223422] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
            />
          </div>
        </div>

        {/* Two column layout for email and phone */}
        <div className="flex flex-col md:flex-row gap-4 px-6 mb-4">
          <div className="flex-1">
            <label
              htmlFor="email"
              className="block font-['Figtree'] text-white text-sm mb-2"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Input Your Email here..."
              className="w-full bg-[#223422] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
            />
          </div>
            <div className="flex-1">
            <label
              htmlFor="phone"
              className="block font-['Figtree'] text-white text-sm mb-2"
            >
              Phone Number
            </label>
            <div className="relative group">
              <PhoneInput
              country={"us"}
              value={phone}
              onChange={setPhone}
              containerClass="w-full"
              inputClass="custom-phone-input"
              buttonClass="phone-flag-btn"
              dropdownClass="!bg-white !text-black"
              placeholder="Input Your Phone here..."
              enableSearch
              inputStyle={{
                background: "transparent",
                color: "white",
                border: "1px solid white",
                borderRadius: "0.75rem",
                width: "100%",
                height: "50px",
                fontSize: "20px",
                paddingLeft: "65px",
                paddingRight: "1.25rem",
                outline: "none",
                transition: "border 0.2s, color 0.2s",
              }}
              buttonStyle={{
                background: "transparent",
                border: "1px solid white",
                borderRight: "none",
                paddingRight: "1rem",
                borderRadius: "0.75rem 0 0 0.75rem",
                height: "50px",
                minWidth: "84px",
                padding: "5px 0px 20px 20px",
                display: "flex",
                justifyContent: "start",
                transition: "border 0.2s",
              }}
              dropdownStyle={{
                background: "#292E25",
                color: "#292E25",
              }}
              inputProps={{
                id: "phone",
                name: "phone",
              }}
              />
              <style>
              {`
                .phone-flag-btn .flag {
                width: 28px !important;
                height: 28px !important;
                border-radius: 1rem;
                }
                .phone-flag-btn:hover,
                .phone-flag-btn:active {
                background: none !important;
                box-shadow: none !important;
                }
                .phone-flag-btn .arrow {
                filter: invert(1);
                }
                .selected-flag {
                margin-bottom: 15px !important;
                background: none !important;
                border-right: none !important;
                }
                .selected-flag:hover {
                background: none !important;
                }
                /* Remove border between flag and input always */
                .react-tel-input .form-control {
                border-left: none !important;
                }
                .react-tel-input .selected-flag {
                border-right: none !important;
                }
                .phone-flag-btn {
                border-right: none !important;
                }
                /* Custom focus, hover, active for input */
                .custom-phone-input:focus,
                .custom-phone-input:hover,
                .custom-phone-input:active {
                color: #CBAF7C !important;
                border-color: #CBAF7C !important;
                }
                /* Custom focus, hover, active for flag button */
                .phone-flag-btn:focus,
                .phone-flag-btn:hover,
                .phone-flag-btn:active {
                border-color: #CBAF7C !important;
                }
              `}
              </style>
            </div>
            </div>
        </div>

        {/* Description textarea */}
        <div className="mb-4 px-6">
          <label
            htmlFor="description"
            className="block text-white text-sm mb-2 font-['Figtree']"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Input Your Description..."
            rows={5}
            className="w-full bg-[#223422] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
          ></textarea>
        </div>

        {/* File upload area */}
        <div className="mb-6 px-6">
          <label className="block text-white text-sm mb-2">Attachments</label>
          <div className="border border-dashed hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] border-[#5a6b5d] flex justify-center rounded-lg p-8 text-center cursor-pointer">
            <div>
              <span className="flex items-center gap-2">
                <img src={icon} alt="" />
                <span className="text-white hover:text-[#CBAF7C] underline">
                  Click
                </span>
                <span className="text-[#CBAF7C66] font-['Outfit']">
                  or drag to upload file.
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-[#d5b374] hover:bg-[#c5a364] text-[#2a3b2d] font-medium py-3 px-4 rounded-lg transition duration-200"
        >
          Submit
        </button>
      </form>

      {/* Decorative background text */}
      <div className="w-full hidden bg-[#292E25] absolute left-1/2 z-10 top-87 mb-8 overflow-hidden -translate-x-1/2 lg:flex justify-center pointer-events-none select-none">
        <h1 className="text-[min(18vw,300px)] w-auto whitespace-nowrap leading-[110%] tracking-normal font-['Figtree'] font-semibold text-[#313A2A]">
          CONTACT US
        </h1>
      </div>
      {/* Contact cards */}
      <div className="w-full z-0 lg:top-137 top-137 md:top-100 md:pt-12 flex flex-col md:flex-row gap-8 md:gap-12 sm:mt-10 mt-24 md:mt-0 lg:gap-24 bg-[#292E25] justify-center items-center pt-16 lg:pt-32 pb-12 md:pb-20 lg:pb-24 relative">
        {/* Phone Card */}
        <div
          className="flex flex-col justify-center gap-5 items-center bg-[#20281C] rounded-3xl px-6 py-8 shadow-lg w-full max-w-xs"
          style={{ minWidth: 0, height: 290 }}
        >
          <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-xl bg-[#2C341C]">
            {/* <img src={phone} alt="" /> */}
            <svg width="24" height="24" fill="#CBAF7C">
              <circle cx="12" cy="12" r="12" />
            </svg>
          </div>
          <div className="text-[#CBAF7C] text-lg font-medium mb-1 text-center">
            +1 786 753 8442
          </div>
          <div className="text-[#D5B374] text-[14px] font-['Figtree'] text-center">
            Phone call
          </div>
        </div>
        {/* Email Card */}
        <div
          className="flex flex-col justify-center gap-5 items-center bg-[#20281C] rounded-3xl px-6 py-8 shadow-lg w-full max-w-xs"
          style={{ minWidth: 0, height: 290 }}
        >
          <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-xl bg-[#1C2C1C]">
            <img src={email} alt="" />
          </div>
          <div className="text-[#CBAF7C] text-lg font-medium mb-1 text-center">
            hello@lubaan.com
          </div>
          <div className="text-[#D5B374] text-[14px] font-['Figtree'] text-center">
            Quick chat
          </div>
        </div>
        {/* Address Card */}
        <div
          className="flex flex-col justify-center gap-5 items-center bg-[#20281C] rounded-3xl px-6 py-8 shadow-lg w-full max-w-xs"
          style={{ minWidth: 0, height: 290 }}
        >
          <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-xl bg-[#1C1C2C]">
            <img src={location} alt="" />
          </div>
          <div className="text-[#CBAF7C] text-lg font-medium mb-1 text-center">
            Orlando, United States
          </div>
          <div className="text-[#D5B374] text-[14px] font-['Figtree'] text-center">
            Physical Address
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
