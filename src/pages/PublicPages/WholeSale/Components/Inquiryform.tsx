import { useState } from "react";
// import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import icon from "@/assets/wholesale/icon.png";
import { ChevronDown } from "lucide-react";
// import dropdownsvg from "@/assets/wholesale/Polygon 4.svg";
const quantities = ["10ml", "25ml", "30ml", "50ml", "Bulk"];

const Inquiryform: React.FC = () => {
  const [selectedQty, setSelectedQty] = useState("10ml");
  // const [phone, setPhone] = useState("");
  // const [countryData, setCountryData] = useState({
  //   dialCode: "+1",
  //   countryCode: "us",
  //   flag: "us",
  // });
  

  return (
    <div className="w-full bg-[#292E25] pb-24 py-8 px-2 flex flex-col items-center">
      <form className="w-full max-w-6xl mx-auto">
        <h2 className="text-[28px] md:text-[34px] font-bold font-['Averia'] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] text-center mb-2 pb-1">
          Wholesale Inquiry <span className="text-[#CE9B33]"> Form </span>
        </h2>
        <p className="text-white  text-center mb-6 font-['Figtree'] mt-2 text-[20px]">
          Please fill out the form below to inquire about our wholesale options.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-white font-['Figtree'] mb-2 text-[18px]">
              Business Name
            </label>
            <input
              className="w-full bg-transparent border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none"
              placeholder="Input Your Business Name..."
            />
          </div>
          <div>
            <label className="block text-white mb-2 text-[18px]">
              Contact Person
            </label>
            <input
              className="w-full bg-transparent border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none"
              placeholder="Input Your Name..."
            />
          </div>
          <div>
            <label className="block text-white mb-2 text-[18px]">
              Email address
            </label>
            <input
              className="w-full bg-transparent border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none"
              placeholder="Input Your Email here..."
            />
          </div>
          {/* <div>
            <label className="block text-white mb-2 text-[18px]">
              Phone Number
            </label>
            <div className="flex items-center w-full bg-transparent border border-white hover:border-[#CBAF7C] focus-within:border-[#CBAF7C] rounded-xl h-[56px] group">
              Flag and country code */}
          {/* <div className="flex items-center pl-4 pr-2 gap-2 min-w-[100px]">
                <PhoneInput
                  country={countryData.countryCode}
                  // value={phone}
                  // onChange={(
                  //   value,
                  //   data: { dialCode: string; countryCode: string }
                  // ) => {
                  //   // Remove country code from input value
                  //   const pureNumber = value.replace(data.dialCode, "");
                  //   setPhone(pureNumber);
                  //   setCountryData({
                  //     dialCode: `+${data.dialCode}`,
                  //     countryCode: data.countryCode,
                  //     flag: data.countryCode,
                  //   });
                  // }}
                  // enableSearch
                //   disableDropdown={false}
                //   inputClass="!hidden"
                //   buttonClass="!border-none !bg-transparent !shadow-none !p-0"
                //   dropdownClass="!bg-white !text-black"
                //   buttonStyle={{
                //     background: "transparent",
                //     border: "none",
                //     boxShadow: "none",
                //     padding: 0,
                //     margin: 0,
                //     minWidth: "unset",
                //     height: "0px",
                //     display: "flex",
                //     alignItems: "center",
                //   }}
                //   inputStyle={{ display: "none" }}
                //   containerClass="!flex !items-center"
                // />
            //     <span className="text-white text-base font-['Figtree'] group-hover:text-[#CBAF7C] group-active:text-[#CBAF7C] group-focus:text-[#CBAF7C]">
            //       {countryData.dialCode}
            //     </span>
            //     <span>
                  <img src={dropdownsvg} alt="Dropdown" className="w-6 h-6 " />
                </span>
              </div>
              {/* Divider */}
          {/* <div className="h-10 w-px bg-white mx-2 transition-colors group-hover:bg-[#CBAF7C] group-focus-within:bg-[#CBAF7C]" /> */}
          {/* Input field */}
          {/* <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="flex-1 bg-transparent border-none outline-none text-white text-[16px] group-hover:placeholder-[#CBAF7C] group-active:placeholder-[#CBAF7C] group-focus:placeholder-[#CBAF7C]  px-2 h-full"
                placeholder="Input Your Phone here..."
              />
            </div> */}
          {/* </div>  */}
          <div>
            <label className="block text-white mb-2 text-[18px]">
              Phone Number
            </label>
            <input
              className="w-full bg-transparent border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none"
              placeholder="Input Your Phone Numer here..."
            />
          </div>
          <div className="relative w-full">
            <label className="block text-white mb-2 text-[18px]">Country</label>
            <select className="appearance-none w-full bg-[#292E25] border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none pr-10 text-[14px]">
              <option className="bg-[#292E25]">Select Country</option>
              <option className="bg-[#292E25]">USA</option>
              <option className="bg-[#292E25]">UK</option>
              <option className="bg-[#292E25]">Somalia</option>
            </select>
            <ChevronDown
              size={16}
              className="absolute right-4 top-[70%] -translate-y-1/2 text-white pointer-events-none"
            />
          </div>
          <div className="relative w-full">
            <label className="block text-white mb-2 text-[18px]">
              Desired Product
            </label>
            <select className="appearance-none w-full bg-[#292E25] border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none pr-10 text-[14px]">
              <option className="bg-[#292E25]">Select Product</option>
              <option className="bg-[#292E25]">Frankincense Oil</option>
              <option className="bg-[#292E25]">Myrrh Oil</option>
            </select>
            <ChevronDown
              size={16}
              className="absolute right-4 top-[70%] -translate-y-1/2 text-white pointer-events-none"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2 text-[18px]">
            Product Quantity
          </label>
          <div className="flex gap-6 flex-wrap">
            {quantities.map((qty) => (
              <button
                type="button"
                key={qty}
                onClick={() => setSelectedQty(qty)}
                className={`md:px-6 px-3 py-1 md:w-[210px] rounded-full border border-[#794316] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] text-[15px] font-['Figtree'] transition ${
                  selectedQty === qty
                    ? "bg-[#794316] border-[#794316] text-[#292E25]"
                    : "bg-transparent border-[#CBAF7C] text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C]"
                }`}
              >
                {qty}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-white mb-2 text-[18px]">
            Description
          </label>
          <textarea
            className="w-full lg:h-[163px] bg-transparent border border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl px-5 py-4 text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] outline-none min-h-[90px]"
            placeholder="Input Your Description..."
          />
        </div>
        <div className="mb-6">
          <label className="block text-white mb-2 text-[18px]">
            Attachments
          </label>
          <div className="w-full border border-dashed border-white hover:border-[#CBAF7C] active:border-[#CBAF7C] focus:border-[#CBAF7C] rounded-xl min-h-[70px] flex flex-col items-center justify-center py-4 text-white text-[13px] cursor-pointer">
            <div>
              <span className="flex items-center gap-2">
                <img src={icon} alt="" />
                <span className="text-white hover:text-[#CBAF7C] active:text-[#CBAF7C] focus:text-[#CBAF7C] underline">
                  Click
                </span>
                <span className="text-[#CBAF7C66] font-['Outfit']">
                  or drag to upload file.
                </span>
              </span>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-[#CBAF7C] hover:bg-[#CE9B33] text-[#223422] font-semibold md:py-4 py-2 rounded-lg text-lg font-['Figtree'] transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Inquiryform;
