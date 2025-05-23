import { useState } from "react";
import image from "../../assets/Frame 1321314702.svg";
import Group from "../../assets/Group.svg";
import { Link } from "react-router-dom";
const navLinks = [
  { name: "Home", href: "/", highlight: true },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/product" },
  { name: "Sustainability", href: "/sustainability" },
  { name: "Wholesale", href: "/wholesale" },
  { name: "Blog", href: "/blog" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full absolute z-10 flex justify-center pt-4 ">
        <div className="bg-[#223422] w-[94%] min-h-[63px] rounded-4xl flex items-center justify-between px-3 lg:px-8">
          {/* Logo */}
          <Link to="/">
            <div className="flex-shrink-0 py-2">
              <img src={image} alt="" className="h-8 sm:h-10 w-auto" />
            </div>
          </Link>
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-[35px] text-[#fff] font-Figtree">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={link.highlight ? "text-[#CBAF7C]" : ""}
              >
                {link.name}
              </Link>
            ))}
          </div>
          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-[15px]">
            <div>
              <img src={Group} alt="" className="h-6 sm:h-8 w-auto" />
            </div>
            <Link to="/contactus" className="">
              <button className="w-[120px] h-[40px] rounded-[10px] hover:cursor-pointer border border-solid border-white text-[#fff] font-Archivo">
                Contact Us
              </button>
            </Link>
            <button className="w-[120px] h-[40px] rounded-[10px] border border-solid bg-[#CBAF7C] text-[#223422] font-Archivo">
              SignUp
            </button>
          </div>
          {/* Hamburger for mobile/ipad (up to lg) */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
          >
            <span
              className={`block w-6 h-0.5 bg-white mb-1 transition-all ${
                open ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-white mb-1 transition-all ${
                open ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-white transition-all ${
                open ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>
      {/* Mobile/iPad Menu */}
      {open && (
        <div className="fixed inset-0 bg-[#223422] z-30 flex flex-col items-center justify-center lg:hidden transition-all min-h-screen">
          <button
            className="absolute top-6 right-6 w-10 h-10 flex flex-col justify-center items-center"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <span className="block w-6 h-0.5 bg-white rotate-45 translate-y-1.5"></span>
            <span className="block w-6 h-0.5 bg-white -rotate-45 -translate-y-1.5"></span>
          </button>
          <nav className="flex flex-col gap-8 text-[#fff] font-Figtree text-2xl items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={link.highlight ? "text-[#CBAF7C]" : ""}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 items-center mt-10">
            <img src={Group} alt="" className="h-8 w-auto" />{" "}
            <Link to="/contactus">
              <button className="hover:cursor-pointer  w-[120px] h-[40px] rounded-[10px] border border-solid border-white text-[#fff] font-Archivo">
                Contact Us
              </button>
            </Link>
            <button className="w-[120px] h-[40px] rounded-[10px] border border-solid bg-[#CBAF7C] text-[#223422] font-Archivo">
              SignUp
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
