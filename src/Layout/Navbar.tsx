import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Link, NavLink} from "react-router-dom";
// import { selectUser } from "@/store/features/auth/auth.slice";
// import { useAppSelector } from "@/store/hook";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CommonWrapper from "@/common/CommonWrapper";
import logo from "@/assets/icon/finalLogo.svg";

type  NavItemProps = {
  to: string;
  label: string;
};  

const Navbar: React.FC = () => {
  // const navigate = useNavigate();
  // const user = useAppSelector(selectUser);
  // const dispatch = useAppDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // const handleLogout = () => {
  //   dispatch(logout());
  //   navigate("/login");
  //   setIsMobileMenuOpen(false);
  // };

    // Hide Navbar on login and signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }


  const navLinks : NavItemProps[] = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/blogs", label: "Blog" },
    { to: "/bookings", label: "Booking" },
    { to: "/reviews", label: "Reviews" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <CommonWrapper>
        <div className="flex items-center justify-between py-2 md:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4">
            <img className="w-28 h-14 md:w-[190px] md:h-[62px]" src={logo} alt="logo" />
            {/* <div className="text-black">
              <h4 className="text-lg hidden sm:block">Robyn Bartholomew</h4>
              <span className="text-sm text-pcolor-gray hidden sm:block">
                Law Enforcement Technical Consultant
              </span>
            </div> */}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-lg ${
                    isActive ? "text-[#155DFC] font-semibold" : "text-black hover:text-[#155DFC]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/dashboard/overview" className="bg-blue-100 px-4 py-2 rounded text-blue-500 font-semibold hover:text-blue-600" >Dashboard</Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="outline" 
                  className="p-2 border-gray-300 hover:bg-gray-50"
                  aria-label="Open menu"
                >
                  <Menu className="w-5 h-5 text-black" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[85vw] max-w-sm bg-white flex flex-col p-0">
                {/* Header */}
                <div className="flex items-center gap-3 border-b p-2">
                  <img className="w-28 h-14 md:w-[190px] md:h-[62px]" src={logo} alt="logo" />
                  {/* <div className="text-black">
                    <h4 className="text-base font-semibold">Robyn Bartholomew</h4>
                    <span className="text-xs text-pcolor-gray">
                      Law Enforcement Consultant
                    </span>
                  </div> */}
                </div>

                {/* Navigation Links - Column Layout */}
                <div className="flex-1 p-4">
                  <div className="grid grid-cols-1 gap-2">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.to}>
                        <NavLink
                          to={link.to}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors border-l-4 ${
                              isActive 
                                ? "text-[#155DFC] bg-blue-50 font-semibold border-[#155DFC]" 
                                : "text-gray-700 hover:text-[#155DFC] hover:bg-gray-50 border-transparent"
                            }`
                          }
                        >
                          {link.label}
                        </NavLink>
                        
                      </SheetClose>
                    ))}
                    <Link to="/dashboard/overview" className="bg-blue-100 px-3 py-3 rounded text-blue-500 font-semibold hover:text-blue-600" >Dashboard</Link>
                  </div>
                </div>

                {/* User Section */}
                {/* {user && (
                  <div className="border-t p-4 bg-gray-50">
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="w-10 h-10">
                        {user.profilePhoto ? (
                          <AvatarImage src={user.profilePhoto} alt={user.fullName} />
                        ) : (
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {user.fullName?.[0]?.toUpperCase() || "U"}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{user.fullName}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <SheetClose asChild>
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="w-full border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      >
                        Logout
                      </Button>
                    </SheetClose>
                  </div>
                )} */}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </CommonWrapper>
    </nav>
  );
};

export default Navbar;









// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
// import { Menu } from "lucide-react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { logout, selectUser } from "@/store/features/auth/auth.slice";
// import { useAppDispatch, useAppSelector } from "@/store/hook";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import CommonWrapper from "@/common/CommonWrapper";
// import logo from "@/assets/icon/logo.svg";

// const Navbar: React.FC = () => {
//   const navigate = useNavigate();
//   const user = useAppSelector(selectUser);
//   const dispatch = useAppDispatch();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate("/login");
//     setIsMobileMenuOpen(false);
//   };

//   const navLinks = [
//     { to: "/", label: "Home" },
//     { to: "/about", label: "About" },
//     { to: "/portfolio", label: "Portfolio" },
//     { to: "/blog", label: "Blog" },
//     { to: "/booking", label: "Booking" },
//     { to: "/reviews", label: "Reviews" },
//     { to: "/contact", label: "Contact" },
//   ];

//   return (
//     <nav className="bg-white shadow sticky top-0 z-50">
//       <CommonWrapper>
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-4">
//             <img className="w-[36px] h-[36px]" src={logo} alt="logo" />
//             <div className="text-black">
//               <h4 className="text-lg hidden sm:block">Robyn Bartholomew</h4>
//               <span className="text-sm text-pcolor-gray hidden sm:block">
//                 Law Enforcement Technical Consultant
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-4">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.to}
//                 to={link.to}
//                 className={({ isActive }) =>
//                   `px-3 py-2 rounded-md text-lg ${
//                     isActive ? "text-[#155DFC] font-semibold" : "text-black hover:text-[#155DFC]"
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//           </div>

//           {/* Mobile Menu */}
//           <div className="md:hidden flex items-center">
//             <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
//               <SheetTrigger asChild>
//                 <Button 
//                   variant="outline" 
//                   className="p-2 border-gray-300 hover:bg-gray-50"
//                   aria-label="Open menu"
//                 >
//                   <Menu className="w-5 h-5 text-black" />
//                 </Button>
//               </SheetTrigger>

//               <SheetContent side="right" className="w-[85vw] max-w-sm bg-white flex flex-col p-0">
//                 {/* Header */}
//                 <div className="flex items-center gap-3 border-b p-4">
//                   <img className="w-8 h-8" src={logo} alt="logo" />
//                   <div className="text-black">
//                     <h4 className="text-base font-semibold">Robyn Bartholomew</h4>
//                     <span className="text-xs text-pcolor-gray">
//                       Law Enforcement Consultant
//                     </span>
//                   </div>
//                 </div>

//                 {/* Navigation Links - Column Layout */}
//                 <div className="flex-1 p-4">
//                   <div className="grid grid-cols-1 gap-2">
//                     {navLinks.map((link) => (
//                       <SheetClose asChild key={link.to}>
//                         <NavLink
//                           to={link.to}
//                           onClick={() => setIsMobileMenuOpen(false)}
//                           className={({ isActive }) =>
//                             `flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
//                               isActive 
//                                 ? "text-[#155DFC] bg-blue-50 font-semibold border-l-4 border-[#155DFC]" 
//                                 : "text-gray-700 hover:text-[#155DFC] hover:bg-gray-50"
//                             }`
//                           }
//                         >
//                           {link.label}
//                         </NavLink>
//                       </SheetClose>
//                     ))}
//                   </div>
//                 </div>

//                 {/* User Section */}
//                 {user && (
//                   <div className="border-t p-4 bg-gray-50">
//                     <div className="flex items-center gap-3 mb-3">
//                       <Avatar className="w-10 h-10">
//                         {user.profilePhoto ? (
//                           <AvatarImage src={user.profilePhoto} alt={user.fullName} />
//                         ) : (
//                           <AvatarFallback className="bg-blue-100 text-blue-600">
//                             {user.fullName?.[0]?.toUpperCase() || "U"}
//                           </AvatarFallback>
//                         )}
//                       </Avatar>
//                       <div className="flex-1 min-w-0">
//                         <p className="font-semibold text-sm truncate">{user.fullName}</p>
//                         <p className="text-xs text-gray-500 truncate">{user.email}</p>
//                       </div>
//                     </div>
//                     <SheetClose asChild>
//                       <Button
//                         onClick={handleLogout}
//                         variant="outline"
//                         className="w-full border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
//                       >
//                         Logout
//                       </Button>
//                     </SheetClose>
//                   </div>
//                 )}
//               </SheetContent>
//             </Sheet>
//           </div>
//         </div>
//       </CommonWrapper>
//     </nav>
//   );
// };

// export default Navbar;      