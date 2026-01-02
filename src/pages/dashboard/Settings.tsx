import { useState } from "react";
import DashboardHeading from "@/common/DashboardHeading";
import ProfileInformation from "@/components/dashboardSettings/ProfileInformation";
import NotificationPreference from "@/components/dashboardSettings/NotificationPreference";
import ChangePassword from "@/components/dashboardSettings/ChangePassword";
import { User, Bell, Lock } from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState<
    "profile" | "notification" | "security"
  >("profile");

  const tabs = [
    { key: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
    {
      key: "notification",
      label: "Notifications",
      icon: <Bell className="w-4 h-4" />,
    },
    { key: "security", label: "Security", icon: <Lock className="w-4 h-4" /> },
  ] as const;

  return (
    <div className="w-full min-h-screen">
      <DashboardHeading
        title="Settings"
        description="Manage your account settings and preferences"
      />

      {/* Tabs */}
      <div className="overflow-x-auto md:pb-6">
        <div className="inline-flex flex-col md:flex-row gap-2 bg-[#ECECF0] rounded-xl md:rounded-full p-2 md:p-1 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-6 md:px-8 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer shrink-0 ${
                activeTab === tab.key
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

      {/* Active Tab Content */}
      <div className="mt-4">
        {activeTab === "profile" && <ProfileInformation />}
        {activeTab === "notification" && <NotificationPreference />}
        {activeTab === "security" && <ChangePassword />}
      </div>
    </div>
  );
};

export default Settings;
