'use client';

import { useState } from 'react';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = { role: 'user', content: inputValue };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Error del servidor');

      setMessages((prev) => [...prev, { role: 'assistant', content: data.text }]);

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4 text-center border-b border-gray-700">
        <h1 className="text-2xl font-bold text-blue-400">🤖 Mi Chat con Gemini AI</h1>
        <p className="text-gray-400 text-sm mt-1">gemini-2.0-flash · Vercel AI SDK</p>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-4 max-w-3xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-4xl mb-4">💬</p>
            <p className="text-lg">¡Hola! Escribe algo para empezar...</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              message.role === 'user'
                ? 'bg-blue-600 text-white rounded-br-none'
                : 'bg-gray-700 text-gray-100 rounded-bl-none'
            }`}>
              <span className="block font-semibold mb-1 text-xs opacity-70">
                {message.role === 'user' ? '🧑 Tú' : '🤖 Gemini'}
              </span>
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-700 px-4 py-3 rounded-2xl text-sm text-gray-300 animate-pulse">
              🤖 Gemini está escribiendo...
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-900 border border-red-500 text-red-200 px-4 py-3 rounded-xl text-sm">
            ❌ {error}
          </div>
        )}
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="flex gap-3 max-w-3xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu mensaje..."
            disabled={isLoading}
            className="flex-1 bg-gray-700 text-white border border-gray-600 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            {isLoading ? '...' : 'Enviar'}
          </button>
        </form>
      </footer>
    </div>
  );
}