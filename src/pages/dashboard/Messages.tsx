import DashboardHeading from "@/common/DashboardHeading";
import ChatInterface from "@/components/dashboard/message/ChatInterface";

const Messages = () => {
    return <div className="">
        <div>
            <DashboardHeading title="Messages" description="Manage client communications and inquiries" />
        </div>
        <ChatInterface />
    </div>;
};

export default Messages;
