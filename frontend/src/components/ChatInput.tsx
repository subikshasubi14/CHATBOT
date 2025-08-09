import React, { useState, KeyboardEvent } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-3 sm:p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end gap-2 sm:gap-3">
          {/* Attachment Button */}
          <button className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95">
            <Paperclip size={18} className="sm:w-5 sm:h-5" />
          </button>

          {/* Message Input */}
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={disabled}
              className="w-full p-2 sm:p-3 pr-10 sm:pr-12 border border-gray-300 rounded-2xl resize-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 max-h-32 text-sm sm:text-base"
              rows={1}
              style={{
                minHeight: '40px',
                height: Math.min(Math.max(48, message.split('\n').length * 24), 128)
              }}
            />
            
            {/* Voice Input Button */}
            <button className="absolute right-2 sm:right-3 bottom-2 sm:bottom-3 p-1 text-gray-400 hover:text-gray-600 transition-all duration-200 transform hover:scale-110 active:scale-95">
              <Mic size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            className={`flex-shrink-0 p-2 sm:p-3 rounded-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 ${
              message.trim() && !disabled
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={16} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}