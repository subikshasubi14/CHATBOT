import React from 'react';
import { useState } from 'react';
import ChatHistory from './components/ChatHistory';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import { useChatbot } from './hooks/useChatbot';
import { MessageSquare, Menu, X } from 'lucide-react';

function App() {
  const {
    conversations,
    currentConversation,
    isTyping,
    sendMessage,
    selectConversation,
    createNewConversation,
    deleteConversation,
    addTagToConversation,
    removeTagFromConversation,
    exportConversations,
    importConversations
  } = useChatbot();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex bg-white relative">
      {/* Left Sidebar - Chat History */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-30 h-full transition-transform duration-300 ease-in-out`}>
        <ChatHistory
          conversations={conversations}
          onSelectConversation={selectConversation}
          onNewConversation={createNewConversation}
          onDeleteConversation={deleteConversation}
          onAddTag={addTagToConversation}
          onRemoveTag={removeTagFromConversation}
          onExport={exportConversations}
          onImport={importConversations}
        />
      </div>
      
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="border-b border-gray-200 p-3 sm:p-4 bg-white">
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <MessageSquare size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-semibold text-gray-900">
                {currentConversation?.title || 'AI Assistant'}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">
                {isTyping ? 'Typing...' : 'Online'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            {currentConversation?.messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {isTyping && <TypingIndicator />}
            
            {/* Empty state */}
            {!currentConversation?.messages.length && (
              <div className="text-center py-12 sm:py-16">
                <MessageSquare size={48} className="sm:w-16 sm:h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg sm:text-xl font-medium text-gray-600 mb-2">
                  Start a conversation
                </h3>
                <p className="text-sm sm:text-base text-gray-500 px-4">
                  Send a message to begin chatting with the AI assistant
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Input */}
        <ChatInput onSendMessage={sendMessage} disabled={isTyping} />
      </div>
    </div>
  );
}

export default App;