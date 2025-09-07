import './App.css';
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const apiKey = import.meta.env.VITE_API_KEY;
  const [Question, setQuestion] = useState("");
  const [Answer, setAnswer] = useState("");

  async function generate() {
    setAnswer("Loading...");
    try {
      const response = await axios({
        url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        method: "post",
        data: {
          "contents": [
            {
              "parts": [
                {
                  "text": Question
                }
              ]
            }
          ]
        }
      });
      // Clean up the response text by removing markdown symbols
      const cleanText = response.data.candidates[0].content.parts[0].text
        .replace(/\*\*/g, '')  // Remove double asterisks
        .replace(/\*/g, '')    // Remove single asterisks
        .replace(/`/g, '')     // Remove backticks
        .replace(/#/g, '')     // Remove hash symbols
        .trim();               // Remove extra whitespace
      setAnswer(cleanText);
    } catch (error) {
      setAnswer("Oops! Something went wrong.");
      console.error(error);
    }
  }

  return (
    <div className="w-screen h-screen bg-[#f5f0e6] flex items-start justify-center p-6 overflow-auto">
      <div className="w-1/2 h-1/1 w-screen-xl bg-white rounded-2xl shadow-lg p-8 space-y-6 my-8">
        <h1 className="text-3xl font-bold text-center text-[#8B7355] mb-8">Chat Bot</h1>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={Question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") generate();
            }}
            className="w-full h-12 px-4 rounded-lg border-2 border-[#e6d5c3] focus:border-[#8B7355] focus:outline-none transition-colors duration-200 text-gray-700 placeholder-gray-400"
          />
          
          <button 
            onClick={generate}
            className="w-full h-12 bg-[#8B7355] text-white rounded-lg hover:bg-[#a68b6f] transition-colors duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Generate
          </button>
        </div>

        <div className="mt-6 p-4 bg-[#f9f5f0] rounded-lg min-h-[100px] max-h-[60vh] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#8B7355] [&::-webkit-scrollbar-thumb]:rounded-full">
          <p className="text-gray-700 whitespace-pre-wrap pr-2">
            {Answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
