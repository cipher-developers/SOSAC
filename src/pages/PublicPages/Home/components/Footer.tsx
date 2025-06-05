import { useState } from "react";

import header_shop_arrow from "../../../../assets/east.svg";
import copywrite from "../../../../assets/copywrite.svg";
import fb_img from "../../../../assets/icon-b.svg";
import twitter_img from "../../../../assets/twitter.svg";
import insta_img from "../../../../assets/insta.svg";
import linkdin_img from "../../../../assets/linkdin.svg";
import curve_img from "../../../../assets/curve.svg";
// import Logo from "@/assets/PNGs & SVGs/PNGs & SVGs/4x/Asset 1@4x.png";
import Logo from "@/assets/Asset 1@4x.png";
import { Link } from "react-router-dom";
const Footer = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string): void => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-[#292E25] relative w-full pt-12 pb-4 flex flex-col items-center overflow-hidden">
      {/* Curve background */}
      <img
        src={curve_img}
        alt=""
        className="absolute w-full left-0 top-[220px] md:top-[250px] pointer-events-none select-none"
      />

      {/* Main content */}
      <div className="relative z-10 w-full mx-auto lg:ml-10 flex flex-col items-center px-4">
        {/* Heading */}
        <div className="text-center flex flex-col items-center justify-center mb-8">
          <p className="text-[8vw] sm:text-[48px] md:text-[56px] lg:text-[62px] font-['Averia'] font-[400] text-white ">
            Join Our Journey Of
            <span className="text-[#CBAF7C] font-serif font-bold">
              {" "}
              Purity & Heritage
            </span>
          </p>
          <p className="text-[4vw] sm:text-[20px] md:text-[24px]  text-white font-[400] font-['Figtree'] mt-2 mb-6">
            Experience Sacred Frankincense, Ethically Harvested By Somali
            Communities
          </p>
          <Link
            to="/product"
            className="w-[160px] sm:w-[217px] h-[44px] sm:h-[56px] bg-[#794316] text-[#CBAF7C] rounded-[10px] font-['Archivo'] flex items-center justify-center gap-2 mt-4 text-[16px] sm:text-[20px]"
          >
            Shop Now
            <img src={header_shop_arrow} alt="" className="w-5 h-5" />
          </Link>
        </div>

        {/* Footer links and info */}
        <div className="w-full flex flex-row md:flex-row justify-between items-start gap-8 md:gap-0 mt-12 mb-6">
          {/* Four columns: 1st col 30%, next 3 cols 70% on desktop, stacked on mobile */}
          <div className="w-full flex flex-row md:flex-row">
            {/* Logo & Contact - 30% desktop, full width mobile */}
            <div className="w-full md:w-[35%] flex flex-col items-start p-0 md:pr-8 mb-8 md:mb-0">
              <div className="flex items-center gap-2 md:gap-3 flex-row">
                <img
                  src={Logo}
                  alt="Lubaan Roots"
                  className="h-8 md:h-[40px] sm:h-8 w-auto"
                />
                <span className="text-white text-[18px] md:text-[26px] font-[400] font-['Averia']">
                  Lubaan Roots
                </span>
              </div>
              <p className="text-white/80 text-[16px] font-[400] font-['Figtree'] mt-4">
                info@lubaan.com
              </p>
              <p className="text-white/80 text-[16px] font-[400] font-['Figtree'] mt-2">
                (+1) 2 8921 1100
              </p>
              <p className="text-white/80 text-[16px] font-[400] font-['Figtree'] mt-2">
                Jakarta 456, Africa
              </p>
            </div>

            {/* Resources, Events, About Us - 70% desktop, full width mobile */}
            <div className="w-full md:w-[65%] flex flex-col md:flex-row justify-between text-white/80">
              {/* Resources */}
              <div className="min-w-[120px] flex-1 p-2">
                <p
                  className="text-white font-[400] font-['Figtree'] mb-2 md:mb-2 cursor-pointer md:cursor-default"
                  onClick={() => toggleSection("resources")}
                >
                  Resources
                </p>
                <div
                  className={`${
                    openSection === "resources" ? "block" : "hidden"
                  } md:block`}
                >
                  <Link
                    to="/blog"
                    className="mb-1 hover:cursor-pointer block text-white/70 font-[400] font-['Figtree']"
                  >
                    Blog Articles
                  </Link>
                  <Link
                    to="/product"
                    className="mb-1 hover:cursor-pointer block text-white/70 font-[400] font-['Figtree']"
                  >
                    Featured Products
                  </Link>
                  <Link
                    to="/faq"
                    className="mb-1 hover:cursor-pointer block text-white/70 font-[400] font-['Figtree']"
                  >
                    FAQ’s
                  </Link>
                </div>
              </div>

              {/* Events */}
              <div className="min-w-[120px] flex-1 p-2">
                <p
                  className="text-white font-[400] font-['Figtree'] mb-2 md:mb-2 cursor-pointer md:cursor-default"
                  onClick={() => toggleSection("events")}
                >
                  Events
                </p>
                <div
                  className={`${
                    openSection === "events" ? "block" : "hidden"
                  } md:block`}
                >
                  <p className="mb-1 cursor-pointer text-white/70 font-[400] font-['Figtree']">
                    Calendar
                  </p>
                  <Link
                    to="/product"
                    className="mb-1 hover:cursor-pointer block text-white/70 font-[400] font-['Figtree']"
                  >
                    Products
                  </Link>
                  <p className="mb-1 cursor-pointer text-white/70 font-[400] font-['Figtree']">
                    Challenges
                  </p>
                </div>
              </div>

              {/* About Us */}
              <div className="min-w-[120px] flex-1 p-2">
                <p
                  className="text-white font-[400] font-['Figtree'] mb-2 md:mb-2 cursor-pointer md:cursor-default"
                  onClick={() => toggleSection("about")}
                >
                  About Us
                </p>
                <div
                  className={`${
                    openSection === "about" ? "block" : "hidden"
                  } md:block`}
                >
                  <p className="mb-1 cursor-pointer text-white/70 font-[400] font-['Figtree']">
                    Our Mission
                  </p>
                  <p className="mb-1 cursor-pointer text-white/70 font-[400] font-['Figtree']">
                    Vision
                  </p>
                  <p className="mb-1 cursor-pointer text-white/70 font-[400] font-['Figtree']">
                    Community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Copyright and Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full pt-6 gap-4">
          <div className="flex items-center gap-2 text-white text-[14px] font-[400] font-['Figtree']">
            <img src={copywrite} alt="copyright" className="w-5 h-5" />
            <span>Copyright All Rights Reserved 2025 © Lubaan Roots</span>
          </div>
          <div className="flex gap-5 mt-2 md:mt-0">
            <a
              href="#"
              aria-label="Facebook"
              className="text-white/70 font-[400] font-['Figtree']"
            >
              <img src={fb_img} alt="Facebook" className="w-7 h-7" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-white/70 font-[400] font-['Figtree']"
            >
              <img src={twitter_img} alt="Twitter" className="w-7 h-7" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-white/70 font-[400] font-['Figtree']"
            >
              <img src={insta_img} alt="Instagram" className="w-7 h-7" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-white/70 font-[400] font-['Figtree']"
            >
              <img src={linkdin_img} alt="LinkedIn" className="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
