import { useState } from "react";
import { FaComments,FaSpinner } from "react-icons/fa";

export default function ChatUI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setLoading(true); 
    setMessages([...messages, { role: "user", content: input }]); 
    setInput("");

    const res = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();
    const reply = data.candidates[0].content.parts[0].text;
    setMessages((prev) => [ ...prev, { 
      role: "assistant", content : reply
    }, ]);
    setLoading(false);
  };

  return (
    <>
    <button onClick={() => setOpen(!open)}
      className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700"
    >
      <FaComments size={24} />
    </button>
    {open && (
      <div className="fixed bottom-20 right-6 w-80 h-96 bg-white shadow-xl rounded-lg flex flex-col">
        <div className="p-3 bg-blue-600 text-white font-bold rounded-t-lg">
          AI Chat
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2 flex flex-col">
          <div className="bg-gray-200 px-2 py-1 rounded-lg inline max-w-xs">
            Hello! How can I help you?
          </div>       

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`px-2 py-1 rounded-lg max-w-xs inline ${
                msg.role === "user"
                  ? "bg-blue-500 text-white ml-auto"
                  : "bg-gray-200 text-black mr-auto"
              }`}
            >
              {msg.content}
            </div>
          ))}
          {loading && (
            <div className="w-full flex justify-center items-center py-4">
              <FaSpinner className="animate-spin text-blue-600 text-3xl" />
            </div>
          )}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="p-3 border-t flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 border rounded-lg p-2" placeholder="Type a message..." />
          <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded-lg">
            Send
          </button>
        </form>
      </div>
    )}
    </>
  )
}


