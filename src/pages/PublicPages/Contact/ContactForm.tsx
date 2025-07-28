import "react-phone-input-2/lib/style.css";
import fst from "../../../assets/Dashboard/1.jpg";
import sec from "../../../assets/Dashboard/3.jpg";
import trd from "../../../assets/Dashboard/2.jpg";
import frt from "../../../assets/Dashboard/4.png";
import fiv from "../../../assets/Dashboard/5.png";
import six from "../../../assets/Dashboard/6.png";
import sev from "../../../assets/Dashboard/8.jpg";
import eig from "../../../assets/Dashboard/9.jpg";
const ContactForm = () => {
  // const [phone, setPhone] = useState("");

  return (
    <>
      <div
        className=" w-full mx-auto p-6 md:p-12"
        style={{ backgroundColor: "#D5C0A9" }}
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl  font-[Helvetica] text-gray-800 mb-2">
            We'd love to hear from you!
          </h1>
          <p className="text-gray-600 font-[Helvetica]">
            Whether you have questions about our projects, want to explore
            partnerships, or need donation assistance, reach out below.
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:space-x-12">
          <div className="md:w-1/2">
            <form action="#" method="POST">
              <div className="flex flex-col md:flex-row md:space-x-4 mb-4">
                <div className="w-full md:w-1/2">
                  <label
                    className="block text-sm font-medium text-[#000000] mb-1"
                    htmlFor="first-name"
                  >
                    First name
                  </label>
                  <input
                    className="w-full px-4 py-3 bg-[#f0e6d9] text-[#000000]  rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                    id="first-name"
                    name="first-name"
                    placeholder="Tell us who you are"
                    // style={{ backgroundColor: "#f0e6d9" }}
                    type="text"
                  />
                </div>
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <label
                    className="block text-sm font-[Helvetica] text-[#000000] mb-1"
                    htmlFor="last-name"
                  >
                    Last name
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                    id="last-name"
                    name="last-name"
                    placeholder="Tell us who you are"
                    style={{ backgroundColor: "#f0e6d9" }}
                    type="text"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label
                  className="block text-sm font-medium text-[#000000] mb-1"
                  htmlFor="email"
                >
                  Email address
                </label>
                <input
                  className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                  id="email"
                  name="email"
                  placeholder="Where can we reach you?"
                  style={{ backgroundColor: "#f0e6d9" }}
                  type="email"
                />
              </div>
              <div className="mb-6">
                <label
                  className="block text-sm font-medium text-[#000000] mb-1"
                  htmlFor="interest"
                >
                  Volunteer Interest?
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-md border-gray-300 focus:ring-yellow-500 focus:border-yellow-500"
                  id="interest"
                  name="interest"
                  placeholder="Tell us your Specific Case"
                  rows={6}
                  style={{ backgroundColor: "#f0e6d9" }}
                  defaultValue={""}
                />
              </div>
              <button
                className="w-full text-white font-bold py-3 px-4 rounded-4xl transition duration-300"
                style={{ backgroundColor: "#997455" }}
                type="submit"
              >
                Send to Us
              </button>
            </form>
            <p className="text-xs text-[#000000] mt-4">
              By Contacting us, you agree to our{" "}
              <a className="text-[#997455]" href="#">
                Terms of service
              </a>{" "}
              and{" "}
              <a className=" text-[#997455]" href="#">
                Privacy Policy
              </a>
            </p>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-10 sm:p-10 flex items-center justify-center">
            <div className="relative w-96 h-96 ">
              <div className="absolute inset-0 border border-[#997455] rounded-full" />
              <div className="absolute inset-[40px] border border-[#997455] rounded-full" />
              <div className="absolute inset-[80px] border border-[#997455] rounded-full" />
              <div className="absolute inset-[120px] border border-[#997455] rounded-full" />
              <img
                alt="Woman in hijab"
                className="absolute w-25 h-25 rounded-full object-cover"
                src={fst}
                style={{ top: "-15%", right: "30%" }}
              />
              <img
                alt="Person in face mask"
                className="absolute w-20 h-20 rounded-full object-cover"
                src={sec}
                style={{ top: "5%", left: "20%" }}
              />
              <img
                alt="Mother and child"
                className="absolute w-30 h-30 rounded-full object-cover"
                src={trd}
                style={{ top: "5%", right: "-10%" }}
              />
              <img
                alt="Smiling boy"
                className="absolute w-25 h-25 rounded-full object-cover"
                src={frt}
                style={{ top: "60%", right: 0, transform: "translateY(-50%)" }}
              />
              <img
                alt="Smiling woman"
                className="absolute w-30 h-30 rounded-full object-cover"
                src={fiv}
                style={{ bottom: "-10%", right: "15%" }}
              />
              <img
                alt="Palm trees"
                className="absolute w-28 h-28 rounded-full object-cover"
                src={six}
                style={{
                  top: "50%",
                  left: "30%",
                  transform: "translateY(-50%)",
                }}
              />
              <img
                alt="Boy at desk"
                className="absolute w-30 h-30 rounded-full object-cover"
                src={sev}
                style={{
                  top: "50%",
                  left: "-15%",
                  transform: "translateY(-50%)",
                }}
              />
              <img
                alt="Woman smiling"
                className="absolute w-30 h-30 rounded-full object-cover"
                src={eig}
                style={{ bottom: "-5%", left: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
