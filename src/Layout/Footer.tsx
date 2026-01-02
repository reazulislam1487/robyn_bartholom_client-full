import CommonWrapper from "@/common/CommonWrapper";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/images/footerLogo.png";

const Footer = () => {

  // Hide Navbar on login and signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }


  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <CommonWrapper>
        <div className="mx-auto">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8">
            {/* Left Section */}
            <div className="w-full md:w-[60%]">
              {/* <h3 className="text-xl font-bold mb-4">Robyn Bartholomew</h3> */}
              <div className="relative w-[130px] h-[45px] md:w-40 md:h-[60px] mb-6">
                <img src={logo} alt="Footer Logo"className="object-contain" />
              </div>
              <p className="text-gray-400 text-sm sm:max-w-md">
                Law Enforcement Technical Consultant bringing over 30 years of investigative expertise to film, TV, and media productions.
              </p>
            </div>

            {/* Right Section */}
            <div className="w-full md:w-[40%] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link to="/portfolio" className="hover:text-white transition">Portfolio</Link></li>
                  <li><Link to="/blogs" className="hover:text-white transition">Blog</Link></li>
                  <li><Link to="/about" className="hover:text-white transition">About</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
                  {/* <li><Link to="/dashboard" className="hover:text-white transition">Dashboard</Link></li> */}
                </ul>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-4">Connect</h4>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-white transition">
                    <Linkedin size={24} />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition">
                    <Github size={24} />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition">
                    <Twitter size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025, Rohan Bartholomew. All Rights Reserved.</p>
            <p className="mt-2">
              <a href="#" className="hover:text-white">Privacy Policy</a> ·{" "}
              <a href="#" className="hover:text-white">Terms & Conditions</a>
            </p>
          </div>
        </div>
      </CommonWrapper>
    </footer>
  );
};

export default Footer;
