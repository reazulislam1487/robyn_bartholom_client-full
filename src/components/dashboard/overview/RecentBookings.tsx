import { useGetRecentBookingsQuery } from "@/redux/features/booking/booking.api";
import React from "react";

const RecentBookings: React.FC = () => {
  const { data: recentsBookings } = useGetRecentBookingsQuery(undefined);
  const bookings = recentsBookings?.data || [];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "accepted":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Recent Bookings</h3>
        <p className="text-xs sm:text-sm text-gray-500">Latest consultation requests</p>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 p-3 sm:p-4 rounded-lg"
          >
            <div className="mb-2 sm:mb-0">
              <p className="font-medium text-gray-900 truncate">{booking.fullName}</p>
              <p className="text-sm text-gray-500 truncate">{booking.consultationType}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-sm text-gray-500 mb-1">
                {new Date(booking.preferredDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusStyle(
                  booking.status
                )}`}
              >
                {booking.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentBookings;
