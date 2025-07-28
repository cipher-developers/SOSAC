import logo_img from "../../../../assets/navbar/logoo.png";

import {
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="min-h-screen ">
      {/* Main Contact Section */}
      <div className="container mx-auto w-auto px-4 py-32 relative mr-[5px]">
        {/* Wrapper with relative positioning */}
        <div className="bg-[#997455] md:bg-[#997455] lg:bg-[#997455] sm:ml-0 rounded-5xl text-white p-10 lg:p-16 w-[80%]  relative  ml-15">
          {/* Left Text Section */}
          <div
            className="max-w-2xl 
           "
          >
            <h1 className="text-3xl md:text-3xl sm:text-[30px] text-[Abril Fatface] font-bold leading-tight">
              Contact our partners
              <br />
              to discuss further about
              <br />
              <span className="text-4xl md:text-4xl sm:text-xl font-[Helvetica] mt-2 block">
                Donation in SOMALI!
              </span>
            </h1>
            <p className="text-amber-100 text-lg mt-6">
              Small actions create big change.
              <br />
              Donate in just 2 minutes
            </p>
          </div>

          {/* Form Box - Positioned at bottom right and lifted */}
          <div className=" right-[-100px] bottom-[-125px] bg-white lg:!absolute  text-gray-800 shadow-2xl rounded-2xl p-6 w-full max-w-sm z-10">
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Raffaello Bayu"
                  className="w-full border-0 border-b-2 border-gray-300 focus:border-amber-700 focus:ring-0 bg-transparent py-2"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="thebuild99@gmail.com"
                  className="w-full border-0 border-b-2 border-gray-300 focus:border-amber-700 focus:ring-0 bg-transparent py-2"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Your message here..."
                  className="w-full border-0 border-b-2 border-gray-300 focus:border-amber-700 focus:ring-0 bg-transparent py-2 resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center w-[200px] m-auto justify-center bg-[#997455] hover:bg-stone-400 text-white font-[Helvetica]  py-3 px-6 rounded-full shadow-lg shadow-[#c2ac97]/60 transition duration-300"
              >
                Join Us Now →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo - SOSAC */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src={logo_img} alt="Logo" />
                <span className="font-bold text-xl text-gray-800">SOSAC</span>
              </div>
              <p className="text-gray-600 text-sm font-[Helvetica] leading-relaxed">
                Every contribution funds clean water, education, and sustainable
                futures.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 sm:gap-12 font-[Helvetica] w-[80%] m-auto sm:justify-center sm:items-center lg:col-span-4 lg:gap-30">
              {/* About Us */}
              <div>
                <h3 className="font-[Helvetica] text-gray-800 mb-4">
                  About Us
                </h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li>
                    <Link to="/about" className="hover:text-amber-700">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects" className="hover:text-amber-700">
                      Projects
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Donate
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="font-[Helvetica] text-gray-800 mb-4">Support</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Support Team
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Community
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="font-[Helvetica] text-gray-800 mb-4">Legal</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Security FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Terms of Use
                    </a>
                  </li>
                  <li>
                    <Link to="/privicy" className="hover:text-amber-700">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h3 className="font-[Helvetica] text-gray-800 mb-4">Social</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-amber-700">
                      Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-xs text-black text-center md:text-left">
                <p>© 2024 SOSAC</p>
                <p className="mt-1">
                  Terms • Accessibility • Sitemap • Privacy • Do not sell my
                  personal information.
                </p>
                <p className="mt-1">
                  This site may collect, use and disclose personal information.
                  Please refer to our Privacy for more information.
                </p>
              </div>

              {/* Icons */}
              <div className="flex gap-4">
                <a href="#" className="text-black transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-black transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-black transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-black transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
