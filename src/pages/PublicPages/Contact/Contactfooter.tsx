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

const Contactfooter = () => {
  return (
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
                <a href="#" className="hover:text-amber-700 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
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
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Support Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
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
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Security FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Term of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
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
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-700 transition-colors">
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
  );
};

export default Contactfooter;
