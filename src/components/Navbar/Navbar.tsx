import { useState } from "react";
import Logo from "@/assets/Asset 1@4x.png";
import Group from "../../assets/Group.svg";
import { Link, useLocation } from "react-router-dom";
import { AlignJustify, X } from "lucide-react"; // Import icons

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
  const location = useLocation();

  return (
    <>
      <div className="w-full absolute z-10 flex justify-center pt-4 ">
        <div className="bg-[#223422] w-[94%] min-h-[63px] rounded-4xl flex items-center justify-between px-3 lg:px-8">
          {/* Logo */}
          <Link to="/">
            <div className="flex-shrink-0 py-2">
              <div className="flex flex-row gap-2 md:gap-3 items-center">
                <img
                  src={Logo}
                  alt=""
                  className=" h-8 md:h-[40px] sm:h-8 w-auto"
                />
                <span className="font-[400] font-['Averia'] text-[18px] md:text-[24px] text-white">
                  Lubaan Roots
                </span>
              </div>
            </div>
          </Link>
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-[35px] font[400] font-['Figtree'] text-[#fff] font-Figtree">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={
                  location.pathname === link.href
                    ? "text-[#CBAF7C]"
                    : "text-white"
                }
              >
                {link.name}
              </Link>
            ))}
          </div>
          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-[15px]">
            <Link to="/cart">
              <div>
                <img src={Group} alt="" className="h-[5px] sm:h-8 w-[25px]" />
              </div>
            </Link>
            <Link to="/contactus" className="">
              <button className="w-[120px] h-[40px] rounded-[10px] hover:cursor-pointer border border-solid border-white text-[#fff] font-Archivo">
                Contact Us
              </button>
            </Link>
            <Link to="/register">
              <button className="w-[120px] h-[40px] rounded-[10px] border border-solid bg-[#CBAF7C] text-[#223422] font-Archivo">
                SignUp
              </button>
            </Link>
          </div>
          {/* Hamburger for mobile/ipad (up to lg) */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? (
              <X size={28} color="#fff" />
            ) : (
              <AlignJustify size={28} color="#fff" />
            )}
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
            <X size={28} color="#fff" />
          </button>
          <nav className="flex flex-col gap-8 text-[#fff] font-Figtree text-2xl items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={
                  location.pathname === link.href
                    ? "text-[#CBAF7C]"
                    : "text-white"
                }
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 items-center mt-10">
            <img src={Group} alt="" className="h-8 w-auto " />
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
