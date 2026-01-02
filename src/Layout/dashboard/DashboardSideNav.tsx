import type React from "react";
import { Calendar, FileText, LayoutDashboard, LogOut, MessageSquare, Settings, Star, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";
import { SheetClose } from "@/components/ui/sheet";
import Cookies from "js-cookie";

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
}

interface DashboardNavProps {
    menuOpen?: boolean | undefined;
    setMenuOpen?: Dispatch<SetStateAction<boolean>>;
}

const DashboardSideNav: React.FC<DashboardNavProps> = ({ menuOpen, setMenuOpen }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        Cookies.remove("user");
        navigate("/login");
    };

    const navItems: NavItem[] = [
        { label: "Overview", href: "/dashboard/overview", icon: <LayoutDashboard size={20} /> },
        { label: "Bookings", href: "/dashboard/bookings", icon: <Calendar size={20} /> },
        { label: "Messages", href: "/dashboard/messages", icon: <MessageSquare size={20} /> },
        { label: "Reviews", href: "/dashboard/reviews", icon: <Star size={20} /> },
        { label: "Content", href: "/dashboard/content", icon: <FileText size={20} /> },
        { label: "Settings", href: "/dashboard/settings", icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex flex-col bg-white min-h-screen border-r border-gray-200">
            {/* Sidebar Header for mobile */}
            <div className="sticky top-0 z-30 bg-white px-4 sm:px-6 flex items-center justify-between">
                {menuOpen && (
                    <SheetClose asChild>
                        <button
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            aria-label="Close Menu"
                        >
                            <X size={24} />
                        </button>
                    </SheetClose>
                )}
            </div>

            {/* Scrollable Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 md:px-6 md:py-8 py-6 flex flex-col justify-between">
                <ul className="space-y-1 sm:space-y-2 pb-6">
                    {navItems.map((item, index) => {
                        const isActive = location.pathname === item.href;
                        const linkClass = `
                            flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                            ${isActive
                                ? "bg-blue-50 text-blue-600 border border-blue-100 shadow-sm"
                                : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"}
                        `;

                        const handleClick = () => setMenuOpen?.(false);

                        return (
                            <li key={index}>
                                {menuOpen ? (
                                    <SheetClose asChild>
                                        <Link to={item.href} className={linkClass} onClick={handleClick}>
                                            {item.icon}
                                            <span>{item.label}</span>
                                        </Link>
                                    </SheetClose>
                                ) : (
                                    <Link to={item.href} className={linkClass} onClick={handleClick}>
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-100 transition-colors w-full"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </nav>
        </div>
    );
};

export default DashboardSideNav;
