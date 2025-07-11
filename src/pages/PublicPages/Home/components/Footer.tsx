// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

import { useState } from "react";

const Footer = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Contact Section */}
      <div className="container mx-auto w-auto  px-4 py-16 relative">
        {/* Wrapper with relative positioning */}
        <div className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-3xl text-white p-10 lg:p-16 relative overflow-hidden">
          {/* Left Text Section */}
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Contact our partners
              <br />
              to discuss further about
              <br />
              <span className="text-4xl md:text-5xl font-extrabold mt-2 block">
                Donation in SOMALI!
              </span>
            </h1>
            <p className="text-amber-100 text-lg mt-6">
              Small actions create big change.
              <br />
              Donate in just 2 minutes
            </p>
          </div>

          {/* Decorative Circles */}
          <div className="absolute top-4 right-4 w-32 h-32 bg-white/10 rounded-full z-0" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full z-0" />

          {/* Form Container - Positioned Absolutely */}
          <div className="absolute top-4/5 right-0 transform -translate-y-1/2 bg-white text-gray-800 shadow-lg rounded-2xl p-4 w-full max-w-sm z-10">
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
                  // rows="3"
                  placeholder="Your message here..."
                  className="w-full border-0 border-b-2 border-gray-300 focus:border-amber-700 focus:ring-0 bg-transparent py-2 resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-full font-medium transition-all"
              >
                Join Us Now →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                {/* <div className="w-8 h-8 bg-gray-800 rounded transform rotate-12"></div> */}
                <img src="../../../../assets/navbar/logoo.png" alt="" />
                <span className="font-bold text-xl text-gray-800">SOSAC</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every contribution funds clean water, education, and sustainable
                futures.
              </p>
            </div>

            {/* About Us */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">About Us</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Donate
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Support</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Support Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Legal</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Security FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Term of Use
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Social</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-amber-700 transition-colors"
                  >
                    Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-xs text-gray-500">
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

              {/* Social Icons */}
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-amber-700 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-amber-700 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-amber-700 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-amber-700 transition-colors"
                >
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
