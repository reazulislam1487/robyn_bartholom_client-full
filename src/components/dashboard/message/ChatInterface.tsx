/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import ChatComponents from "./ChatComponents";
import { useGetAllContactQuery } from "@/redux/features/contact/contact.api";

export type Message = {
  id: string;
  content: string;
  isSent: boolean; // true if sent by current user
  timestamp: string;
};

const ChatInterface: React.FC = () => {
  const { data: allContact } = useGetAllContactQuery();
  const contacts = allContact?.data.data || [];

  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [showSidebar, setShowSidebar] = useState(true);

  // Messages state: key = contact ID
  const [messages, setMessages] = useState<Record<string, Message[]>>({});

  // Initialize messages from API replies
  useEffect(() => {
    if (contacts.length > 0) {
      const initialMessages: Record<string, Message[]> = {};
      contacts.forEach((contact) => {
        initialMessages[contact._id] = contact.replies.map((reply: any) => ({
          id: reply._id || new Date().getTime().toString(),
          content: reply.text,
          isSent: reply.from === "me@example.com", // replace with your user email
          timestamp: reply.sentAt,
        }));
      });
      setMessages(initialMessages);
    }
  }, [contacts]);

  return (
    <div className="h-[calc(100vh-220px)] flex w-full">
      <div className="flex w-full max-w-full mx-auto bg-white overflow-hidden md:gap-x-2">
        <ChatComponents
          contacts={contacts}
          messages={messages}
          setMessages={setMessages}
          activeUserId={activeUserId}
          setActiveUserId={setActiveUserId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          messageInput={messageInput}
          setMessageInput={setMessageInput}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
        />
      </div>
    </div>
  );
};

export default ChatInterface;




// // ChatInterface.tsx
// import React, { useState } from "react";
// import ChatComponents from "./ChatComponents";
// import { useGetAllContactQuery } from "@/redux/features/contact/contact.api";

// const ChatInterface: React.FC = () => {
//   const {data: allContact} = useGetAllContactQuery(); 
//   const [activeUserId, setActiveUserId] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [messageInput, setMessageInput] = useState("");
//   const [showSidebar, setShowSidebar] = useState(true);

//   const contacts = allContact?.data.data || [];
//   console.log(contacts);
  
  

//   return (
//     <div className="h-[calc(100vh-220px)] flex w-full">
//       <div className="flex w-full max-w-full mx-auto bg-white overflow-hidden md:gap-x-2">
//         <ChatComponents
//           activeUserId={activeUserId}
//           setActiveUserId={setActiveUserId}
//           searchQuery={searchQuery}
//           setSearchQuery={setSearchQuery}
//           messageInput={messageInput}
//           setMessageInput={setMessageInput}
//           showSidebar={showSidebar}
//           setShowSidebar={setShowSidebar}
//         />
//       </div>
//     </div>
//   );
// };

// export default ChatInterface;
