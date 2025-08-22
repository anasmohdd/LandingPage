import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 mb-20 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between md:gap-x-12 gap-y-8">
          {/* Column 1 */}
          <div className="flex-1 min-w-[150px]">
            <ul className="space-y-3">
              <li><a href="#" className="hover:underline">About us</a></li>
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
            <p className="mb-6 text-gray-200 text-[15px] leading-relaxed">
              Taking seamless key performance indicators offline to maximise the long tail.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-white hover:opacity-70">
                <FaFacebookF className="bg-blue-600 rounded-full w-8 h-8 p-1.5" />
              </a>
              <a href="#" aria-label="YouTube" className="text-white hover:opacity-70">
                <FaYoutube className="bg-red-600 rounded-full w-8 h-8 p-1.5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white hover:opacity-70">
                <FaLinkedinIn className="bg-blue-700 rounded-full w-8 h-8 p-1.5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-white hover:opacity-70">
                <FaTwitter className="bg-sky-400 rounded-full w-8 h-8 p-1.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
