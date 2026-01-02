import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean | null;
  icon: React.ReactNode;
  iconBg: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive,
  icon,
  iconBg,
}) => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div>
          <p className="text-gray-500 text-xs sm:text-sm mb-1">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className={`${iconBg} p-2 sm:p-3 rounded-lg`}>
          <div className="w-5 h-5 sm:w-6 sm:h-6">{icon}</div>
        </div>
      </div>

      <div className="flex items-center gap-1 flex-wrap sm:flex-nowrap">
        {isPositive === true && (
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
        )}
        {isPositive === false && (
          <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500" />
        )}

        <span
          className={`text-xs sm:text-sm font-medium ${
            isPositive === null
              ? "text-gray-500"
              : isPositive
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {change}
        </span>

        <span className="text-gray-500 text-xs sm:text-sm">
          vs last month
        </span>
      </div>
    </div>
  );
};

export default StatCard;
