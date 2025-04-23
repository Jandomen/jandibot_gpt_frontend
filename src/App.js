import React, { useState } from "react";
import Header from "./components/Header";
import Chatbox from "./components/Chatbox";
import Footer from "./components/Footer";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem("isDarkMode") === "true" || false
  );

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => {
      const newMode = !prevMode;
      localStorage.setItem("isDarkMode", newMode);
      return newMode;
    });
  };

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
        <Header toggleDarkMode={toggleDarkMode} />
        <div className="flex-grow">
          <Chatbox />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
