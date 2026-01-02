import { useGetBookingTrendsQuery } from "@/redux/features/booking/booking.api";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const BookingTrends: React.FC = () => {
  const { data: stats } = useGetBookingTrendsQuery();

  const data =
    stats?.data?.map((value, index) => ({
      month: MONTHS[index] || `Month ${index + 1}`,
      value,
    })) || MONTHS.map((month) => ({ month, value: 0 }));

  const maxY = Math.max(...(stats?.data || [0])) + 5;

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm w-full">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Booking Trends</h3>
        <p className="text-xs sm:text-sm text-gray-500">Monthly booking statistics</p>
      </div>

      {/* Make sure parent has fixed height */}
      <div className="w-full h-60 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
            />
            <YAxis
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
              domain={[0, maxY]}
              ticks={[0, 7, 14, 21, 28, 35, 42]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BookingTrends;
