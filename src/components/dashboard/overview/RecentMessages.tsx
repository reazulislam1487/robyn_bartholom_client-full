import { useGetRecentMessageQuery } from "@/redux/features/message/message.api";
import React, { useState } from "react";

const RecentMessages: React.FC = () => {
  const { data: messagesData } = useGetRecentMessageQuery();
  const messages = messagesData?.data?.data || [];

  const [activeIndex, setActiveIndex] = useState<number[]>([0, 1]); // first two active by default

  const handleCardClick = (index: number) => {
    setActiveIndex([index]); // only one active at a time
  };

  const getAvatarColor = (index: number) => {
    const colors = ["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-yellow-500", "bg-pink-500"];
    return colors[index % colors.length];
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Recent Messages</h3>
        <p className="text-xs sm:text-sm text-gray-500">Latest client communications</p>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {messages.map((msg, index) => {
          const isActive = activeIndex.includes(index);
          const firstChar = msg.fullName.charAt(0).toUpperCase();

          return (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className={`flex flex-col sm:flex-row items-start gap-3 p-3 sm:p-4 rounded-xl cursor-pointer transition-colors duration-200 ${isActive ? "bg-blue-50" : "bg-gray-50"
                }`}
            >
              {/* Avatar */}
              <div
                className={`${getAvatarColor(index)} w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm sm:text-base shrink-0`}
              >
                {firstChar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-row items-center justify-between mb-1">
                  <p className="font-medium text-gray-900 truncate">{msg.fullName}</p>
                  {isActive && <div className="w-2 h-2 bg-blue-500 rounded-full md:mt-1 shrink-0" />}
                </div>
                <p className="text-sm sm:text-sm text-gray-600 truncate mb-1">{msg.text}</p>
                <p className="text-xs sm:text-xs text-gray-400">
                  {new Date(msg.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentMessages;
