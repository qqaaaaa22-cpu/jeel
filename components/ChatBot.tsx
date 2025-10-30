
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createChat } from '../services/geminiService';
import type { Chat, GenerateContentResponse } from '@google/genai';
import { ChatBotState, ChatMessage } from '../types';
import { SendIcon } from './icons';

const ChatBot: React.FC = () => {
  const [state, setState] = useState<ChatBotState>({
    chat: null,
    history: [],
    isLoading: false,
    userInput: '',
  });
  const chatHistoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = () => {
      const newChat = createChat();
      setState(s => ({
        ...s,
        chat: newChat,
        history: [{ role: 'model', text: 'Hello! How can I help you with your branding today?' }]
      }));
    };
    initChat();
  }, []);

  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [state.history]);

  const handleSendMessage = useCallback(async () => {
    if (!state.userInput.trim() || !state.chat || state.isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: state.userInput };

    setState(prevState => ({
      ...prevState,
      history: [...prevState.history, userMessage],
      userInput: '',
      isLoading: true,
    }));

    try {
      if (state.chat) {
        const response: GenerateContentResponse = await state.chat.sendMessage({ message: userMessage.text });
        const modelMessage: ChatMessage = { role: 'model', text: response.text };
        
        setState(prevState => ({
          ...prevState,
          history: [...prevState.history, modelMessage],
          isLoading: false,
        }));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: ChatMessage = { role: 'model', text: 'Sorry, I encountered an error. Please try again.' };
      setState(prevState => ({
        ...prevState,
        history: [...prevState.history, errorMessage],
        isLoading: false,
      }));
    }
  }, [state.chat, state.isLoading, state.userInput]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === 'user';
    return (
      <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div
          className={`max-w-md lg:max-w-2xl px-4 py-2 rounded-2xl ${
            isUser
              ? 'bg-indigo-600 text-white rounded-br-none'
              : 'bg-gray-700 text-gray-200 rounded-bl-none'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
      </div>
    );
  };
  
  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-semibold text-white">Chat Assistant</h2>
        <p className="text-sm text-gray-400">Your AI partner for branding questions.</p>
      </div>

      <div ref={chatHistoryRef} className="flex-grow p-6 space-y-6 overflow-y-auto">
        {state.history.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
        {state.isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-700 text-gray-200 rounded-2xl rounded-bl-none px-4 py-3 flex items-center">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse mr-2"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse mr-2 delay-150"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-300"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex items-center bg-gray-900 rounded-lg">
          <input
            type="text"
            value={state.userInput}
            onChange={(e) => setState(s => ({...s, userInput: e.target.value}))}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything about branding..."
            className="flex-grow bg-transparent text-white px-4 py-3 border-none focus:ring-0"
            disabled={state.isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!state.userInput.trim() || state.isLoading}
            className="p-3 text-white bg-indigo-600 rounded-r-lg hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
