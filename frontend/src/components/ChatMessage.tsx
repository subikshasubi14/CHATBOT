import React from 'react';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    sender: 'user' | 'bot';
    timestamp: string;
  };
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex gap-2 sm:gap-3 mb-4 sm:mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <Bot size={14} className="sm:w-4 sm:h-4 text-white" />
        </div>
      )}
      
      <div className={`max-w-xs sm:max-w-sm lg:max-w-md ${isUser ? 'order-first' : ''}`}>
        <div
          className={`p-2 sm:p-3 rounded-2xl ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-md'
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          }`}
        >
          <p className="text-xs sm:text-sm leading-relaxed">{message.content}</p>
        </div>
        <p className={`text-xs text-gray-500 mt-0.5 sm:mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp}
        </p>
      </div>
      
      {isUser && (
        <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gray-600 rounded-full flex items-center justify-center">
          <User size={14} className="sm:w-4 sm:h-4 text-white" />
        </div>
      )}
    </div>
  );
}