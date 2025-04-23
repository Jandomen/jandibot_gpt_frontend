import { useState } from "react";
import axios from "axios";
import { PaperAirplaneIcon } from "@heroicons/react/solid";

function Chatbox() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setChatHistory((prev) => [
      ...prev,
      { from: "user", text: message },
    ]);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/chat`,
        { message }
      );

      const botResponse = response.data[0]?.generated_text || "Error al obtener respuesta.";

      setChatHistory((prev) => [
        ...prev,
        { from: "bot", text: botResponse },
      ]);
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      event.preventDefault(); // Prevenir salto de línea
      handleSendMessage(); // Enviar mensaje
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="border rounded-lg shadow-md p-4 h-[500px] overflow-y-auto bg-white dark:bg-gray-800">
        <div className="space-y-4">
          {chatHistory.map((msg, index) => (
            <div key={index} className={msg.from === "user" ? "text-right" : "text-left"}>
              <p
                className={`inline-block p-2 rounded-lg ${
                  msg.from === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-300 text-black dark:bg-gray-700 dark:text-white"
                }`}
              >
                {msg.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress} // Escuchar la tecla Enter
          className="p-4 border rounded-lg w-full mr-2 text-black dark:text-white bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Escribe un mensaje..."
        />
        <button
          onClick={handleSendMessage}
          className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
        >
          {loading ? (
            <span className="animate-spin">🔄</span>
          ) : (
            <PaperAirplaneIcon className="h-6 w-6" />
          )}
        </button>
      </div>
    </div>
  );
}

export default Chatbox;
