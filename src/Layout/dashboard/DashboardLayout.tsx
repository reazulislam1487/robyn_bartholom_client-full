import { useState } from "react";
import { Outlet } from "react-router";
import DashboardTopNav from "./DashboardTopNav";
import DashboardSideNav from "./DashboardSideNav";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Navigation */}
      <div className="z-20 sticky top-0 bg-white border-b border-gray-200">
        <DashboardTopNav
          onMenuToggle={() => setIsMobileMenuOpen(true)}
          isMobileMenuOpen={isMobileMenuOpen}
          onMenuClose={() => setIsMobileMenuOpen(false)}
        />
      </div>

      <div className="flex flex-1 relative w-full">
        {/* Sidebar (Desktop) */}
        <div className="hidden lg:flex w-[300px] flex-col bg-white border-r border-gray-200 shadow-sm fixed top-[94px] bottom-0 left-0">
          <DashboardSideNav />
        </div>

        {/* Mobile Sidebar (Sheet) */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild></SheetTrigger>
          <SheetContent side="left" className="w-[85vw] max-w-[340px] p-0 bg-white">
            <DashboardSideNav
              menuOpen={isMobileMenuOpen}
              setMenuOpen={setIsMobileMenuOpen}
            />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 md:ml-[300px] px-4 py-6  md:py-8 md:px-8 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
