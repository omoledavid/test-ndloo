import Chat from "@/components/dashboard/messages/chat";
import ConversationsList from "@/components/dashboard/messages/conversationList";
import MessagingComponent from "@/components/dashboard/messages/messaging";
import ChatSearchComponent from "@/components/dashboard/messages/search";

function MessagesPage() {
  return (
    <div className="text-black border-2 w-full border-amber-600 ">
      {/* <MessagingComponent /> */}
      <ConversationsList/>
    </div>
  );
}

export default MessagesPage;
