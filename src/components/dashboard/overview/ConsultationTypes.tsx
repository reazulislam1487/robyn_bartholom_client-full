import { useGetBookingConsultationQuery } from "@/redux/features/booking/booking.api";
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#3b82f6", // blue
  "#8b5cf6", // purple
  "#f59e0b", // amber
  "#10b981", // green
  "#ef4444", // red
  "#f97316", // orange
  "#06b6d4", // cyan
];

const ConsultationTypes: React.FC = () => {
  const { data: consultations } = useGetBookingConsultationQuery();
  const consultationValue = consultations?.data;

  // Convert API object to chart array
  const data =
    consultationValue
      ? Object.entries(consultationValue).map(([name, value], index) => ({
          name,
          value: parseFloat(value.replace("%", "")), // convert "37%" to 37
          color: COLORS[index % COLORS.length],
        }))
      : [];

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Consultation Types</h3>
        <p className="text-xs sm:text-sm text-gray-500">Distribution by service type</p>
      </div>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={90}
              fill="#8884d8"
              dataKey="value"
              label={(entry) => `${entry.value}%`}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs sm:text-sm text-gray-600 truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConsultationTypes;
