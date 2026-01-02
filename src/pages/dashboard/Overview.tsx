import React from "react";
import DashboardHeading from "@/common/DashboardHeading";
import BookingTrends from "@/components/dashboard/overview/BookingTrends";
import ConsultationTypes from "@/components/dashboard/overview/ConsultationTypes";
import RecentBookings from "@/components/dashboard/overview/RecentBookings";
import RecentMessages from "@/components/dashboard/overview/RecentMessages";
import StatCard from "@/components/dashboard/overview/StatCard";
import { useGetBookingSummaryQuery } from "@/redux/features/booking/booking.api";
import { Calendar, Star, MessageSquare, Eye } from "lucide-react";

const Overview: React.FC = () => {
  const { data: stats } = useGetBookingSummaryQuery();
  const totalValue = stats?.data;
  const totalChange = stats?.data?.statsChange;

  // Helper to format change
  const formatChange = (value?: number) => {
    if (value === undefined || value === 0) return { change: "0", isPositive: null };
    return value > 0
      ? { change: `+${value}%`, isPositive: true }
      : { change: `${value}%`, isPositive: false };
  };

  const statsData = [
    {
      title: "Total Bookings",
      value: totalValue?.totalBookings ?? 0,
      ...formatChange(totalChange?.bookings),
      icon: <Calendar className="w-6 h-6 text-white" />,
      iconBg: "bg-blue-500",
    },
    {
      title: "Pending Reviews",
      value: totalValue?.pendingReviews ?? 0,
      ...formatChange(totalChange?.reviews),
      icon: <Star className="w-6 h-6 text-white" />,
      iconBg: "bg-yellow-500",
    },
    {
      title: "Unread Messages",
      value: totalValue?.unreadMessages ?? 0,
      ...formatChange(totalChange?.unread),
      icon: <MessageSquare className="w-6 h-6 text-white" />,
      iconBg: "bg-green-500",
    },
    {
      title: "Total Views",
      value: totalValue?.totalViews ?? 0,
      ...formatChange(totalChange?.views),
      icon: <Eye className="w-6 h-6 text-white" />,
      iconBg: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        <DashboardHeading
          title="Dashboard Overview"
          description="Monitor your business performance and manage activities"
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {statsData.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BookingTrends />
          <ConsultationTypes />
        </div>

        {/* Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentBookings />
          <RecentMessages />
        </div>
      </div>
    </div>
  );
};

export default Overview;
