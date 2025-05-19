// import vector4 from "@/assets/Contactus/Vector 4.png";
// import vector5 from "@/assets/Contactus/Vector 5.png";
// import CONTACT from "@/assets/Contactus/CONTACT US.png";

const ContactForm = () => {
  return (
    <div className="flex relative  items-center justify-center bg-[#292E25] px-4 pt-4 mb-8">
      <form className="lg:w-full w-[80%] absolute top-[-180px] z-20 max-w-7xl bg-[#223422]  px-6 pt-6 rounded-4xl">
        {/* Two column layout for name fields */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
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
              className="w-full bg-[#223422] text-white border border-[#F5F5F7] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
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
              placeholder="Enter Your Password"
              className="w-full bg-[#223422] text-white border border-[#F5F5F7] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
            />
          </div>
        </div>

        {/* Two column layout for email and phone */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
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
              className="w-full bg-[#223422] text-white border border-[#F5F5F7] rounded-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="phone"
              className="block font-['Figtree'] text-white text-sm mb-2"
            >
              Phone Number
            </label>
            <div className="flex">
              <div className="flex items-center bg-[#223422] border border-[#F5F5F7] border-r-0 rounded-l-lg px-2 h-12">
                <span className="flex items-center gap-1">
                  <span className="inline-block w-5 h-3 bg-blue-700 relative overflow-hidden">
                    <span className="absolute inset-0 flex items-center justify-start">
                      <span className="h-full w-1/3 bg-red-600"></span>
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="h-full w-1/3 bg-white"></span>
                    </span>
                    <span className="absolute inset-0 flex items-center justify-end">
                      <span className="h-full w-1/3 bg-red-600"></span>
                    </span>
                  </span>
                  <span className="text-white text-xs">+1</span>
                </span>
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Input Your Phone here..."
                className="flex-1 bg-[#223422] text-white border border-[#F5F5F7] rounded-r-lg p-3 h-12 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
              />
            </div>
          </div>
        </div>

        {/* Description textarea */}
        <div className="mb-4">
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
            className="w-full bg-[#223422] text-white border border-[#F5F5F7] rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-[#5a6b5d]"
          ></textarea>
        </div>

        {/* File upload area */}
        <div className="mb-6">
          <label className="block text-white text-sm mb-2">Attachments</label>
          <div className="border border-dashed border-[#5a6b5d] rounded-lg p-8 text-center cursor-pointer">
            <input type="file" id="fileInput" multiple className="hidden" />
            <p className="text-[#8a9b8d] text-sm flex justify-center items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              Click or drop to upload files
            </p>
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

   
    </div>
  );
};

export default ContactForm;
