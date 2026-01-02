import { useState } from "react";
import { FileText, Briefcase } from "lucide-react";
import PortfolioTable from "@/components/dashboard/content/PortfolioTable";
import BlogpostTable from "@/components/dashboard/content/BlogpostTable";
import DashboardHeading from "@/common/DashboardHeading";

const Content = () => {
  const [activeTab, setActiveTab] = useState<"portfolio" | "blogposts">("portfolio");

  const tabs = [
    { id: "portfolio", label: "Portfolio", icon: <Briefcase className="w-4 h-4" /> },
    { id: "blogposts", label: "Blog Posts", icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full min-h-screen">
      {/* Heading */}
      <DashboardHeading
        title="Content Management"
        description="Manage portfolio items, blog posts, and media content"
      />

      {/* Tabs */}
      <div className="overflow-x-auto pb-4 md:pb-6">
        <div className="inline-flex gap-2 bg-[#ECECF0] rounded-full p-1 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "portfolio" | "blogposts")}
              className={`flex items-center gap-2 px-6 md:px-8 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer  ${activeTab === tab.id
                  ? "bg-white text-black shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Content */}
      <div className="mt-4">
        <div className="w-full">
          {activeTab === "portfolio" ? <PortfolioTable /> : <BlogpostTable />}
        </div>
      </div>
    </div>
  );
};

export default Content;
