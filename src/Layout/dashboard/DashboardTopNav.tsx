import { FaRegBell } from "react-icons/fa";
import profile from "@/assets/icon/finalLogo.svg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

interface DashboardNavProps {
  onMenuToggle?: () => void;
  onMenuClose?: () => void;
  isMobileMenuOpen?: boolean;
}

const DashboardTopNav = ({
  onMenuToggle,
  onMenuClose,
  isMobileMenuOpen,
}: DashboardNavProps) => {
  
  const navigate = useNavigate();
  // Logout function
  const handleLogout = () => {
    Cookies.remove("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 h-[70px] md:h-[94px] flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-sm">
      {/* LEFT: Logo & Mobile Menu */}
      <div className="flex items-center space-x-3">
        {/* Mobile: Logo */}
        <Link to="/">
          <Avatar className="h-18 w-22 md:h-[60px] md:w-44">
            <AvatarImage src={profile} alt="User" />
            <AvatarFallback className="bg-gray-300 text-gray-700">U</AvatarFallback>
          </Avatar>
        </Link>

        {/* Title (Hidden on Mobile when Menu Open) */}
        {/* {!isMobileMenuOpen && (
          <div className="hidden sm:block">
            <h2 className="text-base md:text-lg font-semibold text-black">Admin Dashboard</h2>
            <p className="text-sm text-gray-500">Welcome back, {userName}</p>
          </div>
        )} */}
      </div>

      {/*  RIGHT: Menu toggle or logout area */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={isMobileMenuOpen ? onMenuClose : onMenuToggle}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Menu size={24} className="text-[#4A5565]" />

        </button>

        {/* Desktop Section */}
        {!isMobileMenuOpen && (
          <div className="hidden lg:flex items-center gap-6">
            {/* Notification Icon */}
            <div className="relative cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <FaRegBell className="text-gray-700 w-5 h-5" />
              <div className="absolute -top-0.5 -right-0.5 bg-red-500 h-2 w-2 rounded-full" />
            </div>

            {/* Logout Button */}
            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-700 hover:text-red-600 text-sm font-medium transition-colors cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
                />
              </svg>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardTopNav;
