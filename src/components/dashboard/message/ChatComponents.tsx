/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ChangeEvent, KeyboardEvent } from "react";
import { Search, User, Send, ArrowLeft, MoreVertical } from "lucide-react";
import type { Message } from "./ChatInterface";

// ========== Props ==========
interface ChatComponentsProps {
  contacts: any[];
  messages: Record<string, Message[]>;
  setMessages: React.Dispatch<React.SetStateAction<Record<string, Message[]>>>;
  activeUserId: string | null;
  setActiveUserId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  messageInput: string;
  setMessageInput: (value: string) => void;
  showSidebar: boolean;
  setShowSidebar: (value: boolean) => void;
}

// ========== Component ==========
const ChatComponents: React.FC<ChatComponentsProps> = ({
  contacts,
  messages,
  setMessages,
  activeUserId,
  setActiveUserId,
  searchQuery,
  setSearchQuery,
  messageInput,
  setMessageInput,
  showSidebar,
  setShowSidebar,
}) => {
  const activeUser = contacts.find((u) => u._id === activeUserId) || null;
  const userMessages = activeUserId ? messages[activeUserId] || [] : [];

  const filteredUsers = contacts.filter((user) =>
    user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUserSelect = (userId: string) => {
    setActiveUserId(userId);
    setShowSidebar(false);
  };

  const handleBack = () => {
    setActiveUserId(null);
    setShowSidebar(true);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeUserId) return;

    const newMessage: Message = {
      id: new Date().getTime().toString(),
      content: messageInput.trim(),
      isSent: true,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => ({
      ...prev,
      [activeUserId]: [...(prev[activeUserId] || []), newMessage],
    }));

    setMessageInput("");

    // Optional: call your API to save the message
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) =>
    setMessageInput(e.target.value);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) =>
    setSearchQuery(e.target.value);

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className="flex flex-1 gap-x-4">
      {/* Sidebar */}
      <div
        className={`${
          showSidebar ? "flex" : "hidden"
        } md:flex w-full md:w-80 border border-gray-200 flex-col rounded-lg bg-white`}
      >
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search Message..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredUsers.map((user) => (
            <div
              key={user._id}
              onClick={() => handleUserSelect(user._id)}
              className={`flex items-center p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 transition-colors ${
                activeUserId === user._id ? "bg-blue-50" : ""
              }`}
            >
              <div className="relative shrink-0">
                <div className="w-12 h-12 bg-linear-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {user.fullName[0]}
                  </span>
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {user.fullName}
                  </h4>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 truncate">
                  {user.text || "No messages yet"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Main */}
      <div
        className={`${
          !showSidebar || activeUserId ? "flex" : "hidden"
        } md:flex flex-1 flex-col border border-gray-200 rounded-lg bg-white`}
      >
        {activeUser ? (
          <>
            {/* Header */}
            <div className="bg-white px-4 py-3 flex items-center rounded-t-xl border-b border-stroke border-gray-200">
              <button
                className="md:hidden mr-3 text-gray-600 hover:text-gray-900"
                onClick={handleBack}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center flex-1">
                <div className="w-10 h-10 bg-linear-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mr-3 shrink-0">
                  <span className="text-white text-sm font-semibold">
                    {activeUser.fullName[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-semibold text-gray-900 truncate">
                    {activeUser.fullName}
                  </h2>
                  <p className="text-xs text-green-600 font-medium">
                    Active
                  </p>
                </div>
              </div>
              <button className="text-gray-600 hover:text-gray-900 ml-2">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
              {userMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.isSent ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className={`max-w-[75%]`}>
                    <div
                      className={`rounded-2xl px-4 py-2.5 ${
                        message.isSent
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                    <p
                      className={`text-xs text-gray-500 mt-1 px-2 ${
                        message.isSent ? "text-right" : "text-left"
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="bg-white border-t border-gray-200 p-4 border-t-[rgba(217,217,217,0.40)] rounded-b-xl">
              <div className="flex items-end gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    value={messageInput}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mb-1"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">Select a conversation</p>
              <p className="text-sm mt-2">Choose a contact to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatComponents;






// import React from "react";
// import type { ChangeEvent, KeyboardEvent } from "react";
// import {
//   Search,
//   User,
//   Send,
//   ArrowLeft,
//   MoreVertical,
// } from "lucide-react";

// import { demoUsers, demoMessages } from "./chatDemoData";

// // ========== Props ==========
// interface ChatComponentsProps {
//   activeUserId: string | null;
//   setActiveUserId: (id: string | null) => void;
//   searchQuery: string;
//   setSearchQuery: (value: string) => void;
//   messageInput: string;
//   setMessageInput: (value: string) => void;
//   showSidebar: boolean;
//   setShowSidebar: (value: boolean) => void;
// }

// // ========== Component ==========
// const ChatComponents: React.FC<ChatComponentsProps> = ({
//   activeUserId,
//   setActiveUserId,
//   searchQuery,
//   setSearchQuery,
//   messageInput,
//   setMessageInput,
//   showSidebar,
//   setShowSidebar,
// }) => {
//   const activeUser = demoUsers.find((u) => u.id === activeUserId) || null;
//   const messages = activeUserId ? demoMessages[activeUserId] || [] : [];

//   const filteredUsers = demoUsers.filter((user) =>
//     user.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const handleUserSelect = (userId: string) => {
//     setActiveUserId(userId);
//     setShowSidebar(false);
//   };

//   const handleBack = () => {
//     setActiveUserId(null);
//     setShowSidebar(true);
//   };

//   const handleSendMessage = () => {
//     if (messageInput.trim()) setMessageInput("");
//   };

//   // ===== Event Handlers with proper types =====
//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) =>
//     setMessageInput(e.target.value);
//   const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) =>
//     setSearchQuery(e.target.value);
//   const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") handleSendMessage();
//   };

//   return (
//     <>
//       <div className="flex flex-1 gap-x-4 ">
     
//         {/* Sidebar */}
//         <div
//           className={`${
//             showSidebar ? "flex" : "hidden"
//           } md:flex w-full md:w-80 border border-gray-200 flex-col rounded-lg bg-white`}
//         >
//           <div className="p-4 border-b border-gray-200">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search Message..."
//                 className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 value={searchQuery}
//                 onChange={handleSearchChange}
//               />
//             </div>
//           </div>

//           <div className="flex-1 overflow-y-auto">
//             {filteredUsers.map((user) => (
//               <div
//                 key={user.id}
//                 onClick={() => handleUserSelect(user.id)}
//                 className={`flex items-center p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 transition-colors ${
//                   activeUserId === user.id ? "bg-blue-50" : ""
//                 }`}
//               >
//                 <div className="relative flex-shrink-0">
//                   <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
//                     <span className="text-white text-sm font-semibold">
//                       {user.avatar}
//                     </span>
//                   </div>
//                   {user.status === "online" && (
//                     <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
//                   )}
//                 </div>
//                 <div className="ml-3 flex-1 min-w-0">
//                   <div className="flex items-center justify-between mb-1">
//                     <h4 className="text-sm font-semibold text-gray-900 truncate">
//                       {user.name}
//                     </h4>
//                     <button className="text-gray-400 hover:text-gray-600">
//                       <MoreVertical className="w-4 h-4" />
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500 truncate">
//                     {user.lastMessage}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Chat Main */}
//         <div
//           className={`${
//             !showSidebar || activeUserId ? "flex" : "hidden"
//           } md:flex flex-1 flex-col border border-gray-200 rounded-lg bg-white`}
//         >
//           {activeUser ? (
//             <>
//               {/* Header */}
//               <div className="bg-white px-4 py-3 flex items-center rounded-t-[16px] border-b border-stroke border-gray-200">
//                 <button
//                   className="md:hidden mr-3 text-gray-600 hover:text-gray-900"
//                   onClick={handleBack}
//                 >
//                   <ArrowLeft className="w-5 h-5" />
//                 </button>
//                 <div className="flex items-center flex-1">
//                   <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
//                     <span className="text-white text-sm font-semibold">
//                       {activeUser.avatar}
//                     </span>
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <h2 className="text-base font-semibold text-gray-900 truncate">
//                       {activeUser.name}
//                     </h2>
//                     <p className="text-xs text-green-600 font-medium">
//                       {activeUser.lastSeen}
//                     </p>
//                   </div>
//                 </div>
//                 <button className="text-gray-600 hover:text-gray-900 ml-2">
//                   <MoreVertical className="w-5 h-5" />
//                 </button>
//               </div>

//               {/* Company Info */}
//               <div className="px-4 py-3  bg-white flex p-2.5 items-end gap-2.5">
//                 <div className="flex items-start space-x-3 border border-gray-200 rounded-lg p-3">
//                   <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <span className="text-2xl">🏗️</span>
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <h3 className="text-sm font-semibold text-gray-900">
//                       Carpentry & Woodwork
//                     </h3>
//                     <p className="text-xs text-gray-600 mt-0.5">
//                       Mike Handyman service
//                     </p>
//                     <p className="text-xs text-gray-500 mt-0.5">
//                       Toronto, Canada
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Messages */}
//               <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
//                 {messages.map((message) => (
//                   <div
//                     key={message.id}
//                     className={`flex ${
//                       message.isSent ? "justify-end" : "justify-start"
//                     }`}
//                   >
//                     <div
//                       className={`max-w-[75%] ${
//                         message.isSent ? "order-2" : "order-1"
//                       }`}
//                     >
//                       <div
//                         className={`rounded-2xl px-4 py-2.5 ${
//                           message.isSent
//                             ? "bg-blue-600 text-white rounded-br-sm"
//                             : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
//                         }`}
//                       >
//                         <p className="text-sm leading-relaxed">
//                           {message.content}
//                         </p>
//                       </div>
//                       <p
//                         className={`text-xs text-gray-500 mt-1 px-2 ${
//                           message.isSent ? "text-right" : "text-left"
//                         }`}
//                       >
//                         {message.timestamp}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Input */}
//               <div className="bg-white border-t border-gray-200 p-4 border-t-[rgba(217,217,217,0.40)] rounded-b-[16px]">
//                 <div className="flex items-end gap-2">
//                   <div className="flex-1 relative">
//                     <input
//                       type="text"
//                       placeholder="Type your message..."
//                       className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//                       value={messageInput}
//                       onChange={handleInputChange}
//                       onKeyPress={handleKeyPress}
//                     />
//                   </div>
//                   <button
//                     onClick={handleSendMessage}
//                     className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mb-1"
//                   >
//                     <Send className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="flex-1 flex items-center justify-center text-gray-500">
//               <div className="text-center">
//                 <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
//                 <p className="text-lg font-medium">Select a conversation</p>
//                 <p className="text-sm mt-2">
//                   Choose a contact to start messaging
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default ChatComponents;
