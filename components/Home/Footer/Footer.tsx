"use client";

import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-20 mb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:gap-x-12 gap-y-8">
          
          {/* Left Content */}
          <div className="flex-1 min-w-[300px] md:max-w-3xl px-0 md:px-4 text-lg">
            <div className="flex flex-wrap md:justify-start md:gap-x-12 gap-y-8 mt-24">
              
              {/* Column 1 */}
              <div className="flex-1 min-w-[150px]">
                <ul className="space-y-3">
                  <li><a href="#insights" className="hover:underline">About us</a></li>
                  <li><a href="#" className="hover:underline">About Founder</a></li>
                  <li><a href="#" className="hover:underline">Contact us</a></li>
                  <li><a href="#" className="hover:underline">Team</a></li>
                  <li><a href="#" className="hover:underline">Locations</a></li>
                </ul>
              </div>

              {/* Column 2 */}
              <div className="flex-1 min-w-[150px]">
                <ul className="space-y-3">
                  <li><a href="#" className="hover:underline">FAQ</a></li>
                  <li><a href="#" className="hover:underline">Terms &amp; Conditions</a></li>
                  <li><a href="#" className="hover:underline">Careers</a></li>
                  <li><a href="#" className="hover:underline">Solutions</a></li>
                  <li><a href="#" className="hover:underline">Our Process</a></li>
                </ul>
              </div>

              {/* Column 3 */}
              <div className="flex-1 min-w-[220px]">
                <h4 className="mb-2 font-semibold text-gray-400">Get In Touch</h4>
                <p className="mb-6 text-gray-200 text-lg leading-relaxed">
                  Taking seamless key performance indicators offline to maximise the long tail.
                </p>
                <div className="flex space-x-4">
                  <a href="https://www.linkedin.com/company/blackcoffer/posts/?feedView=all" aria-label="Facebook" className="text-white hover:opacity-70">
                    <FaFacebookF className="bg-blue-600 rounded-full w-8 h-8 p-1.5" />
                  </a>
                  <a href="https://www.linkedin.com/company/blackcoffer/posts/?feedView=all" aria-label="YouTube" className="text-white hover:opacity-70">
                    <FaYoutube className="bg-red-600 rounded-full w-8 h-8 p-1.5" />
                  </a>
                  <a href="https://www.linkedin.com/company/blackcoffer/posts/?feedView=all" aria-label="LinkedIn" className="text-white hover:opacity-70">
                    <FaLinkedinIn className="bg-blue-700 rounded-full w-8 h-8 p-1.5" />
                  </a>
                  <a href="https://www.linkedin.com/company/blackcoffer/posts/?feedView=all" aria-label="Twitter" className="text-white hover:opacity-70">
                    <FaTwitter className="bg-sky-400 rounded-full w-8 h-8 p-1.5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side: Larger animation aligned top and right */}
          <div className="flex items-start justify-end min-w-[250px] px-0">
            <DotLottieReact
              src="https://lottie.host/2d2dee36-09ae-4428-a8b0-18d7b54a5756/el4TKtAdei.lottie"
              loop
              autoplay
              style={{ width: "350px", height: "400px" }}
            />
          </div>

        </div>
      </div>
    </footer>
  );
}