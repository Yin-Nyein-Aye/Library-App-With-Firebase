import { useConversation } from "@elevenlabs/react";
import { FaMicrophone, FaStop } from "react-icons/fa";

function ChatAgent() {
  const conversation = useConversation({
    agentId: import.meta.env.VITE_ELEVENLABS_AGENT_ID,
    apiKey: import.meta.env.VITE_ELEVENLABS_API_KEY,
  });
  return (
    <div className="fixed bottom-6 right-6">
      {conversation.status !== "connected" ? (
        <button
          onClick={conversation.startSession}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-lg hover:scale-105 transition-transform"
        >
          <FaMicrophone size={20} />
          {conversation.isSpeaking && (
            <span className="absolute inset-0 rounded-full border-2 border-blue-400 animate-pulse"></span>
          )}
        </button>
      ) : (
        <button
          onClick={conversation.endSession}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg hover:scale-105 transition-transform"
        >
          <FaStop size={20} />
          {conversation.isSpeaking && (
            <>
              <span className="absolute w-14 h-14 rounded-full border border-blue-400 animate-ping"></span>
              <span className="absolute w-20 h-20 rounded-full border border-blue-300 animate-ping delay-200"></span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default ChatAgent;
