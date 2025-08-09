
import { MessageSquare, Plus, Trash2 } from 'lucide-react';

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: string;
  isActive: boolean;
}

interface ChatHistoryProps {
  conversations: Conversation[];
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
}

export default function ChatHistory({ 
  conversations, 
  onSelectConversation, 
  onNewConversation,
  onDeleteConversation 
}: ChatHistoryProps) {
  return (
    <div className="w-full sm:w-80 lg:w-96 bg-gray-50 border-r border-gray-200 flex flex-col h-full min-w-0 rounded-none">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={onNewConversation}
          className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
        >
          <Plus size={20} />
          <span className="font-medium text-sm sm:text-base">New Conversation</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-600 mb-3 px-1">Recent Conversations</h3>
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className={`group relative p-2 sm:p-3 rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] ${
              conversation.isActive
                ? 'bg-blue-100 border border-blue-200 shadow-md'
                : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:shadow-md'
            }`}
            onClick={() => onSelectConversation(conversation.id)}
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <MessageSquare 
                size={14} 
                className={`mt-0.5 sm:mt-1 flex-shrink-0 ${
                  conversation.isActive ? 'text-blue-600' : 'text-gray-400'
                }`} 
              />
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium text-xs sm:text-sm truncate ${
                  conversation.isActive ? 'text-blue-900' : 'text-gray-900'
                }`}>
                  {conversation.title}
                </h4>
                <p className="text-xs text-gray-500 truncate mt-0.5 sm:mt-1 leading-tight">
                  {conversation.lastMessage}
                </p>
                <p className="text-xs text-gray-400 mt-0.5 sm:mt-1">
                  {conversation.timestamp}
                </p>
              </div>
            </div>
            
            {/* Delete Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteConversation(conversation.id);
              }}
              className="absolute top-1 right-1 sm:top-2 sm:right-2 opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-red-100 text-gray-400 hover:text-red-600 transition-all duration-200 transform hover:scale-110 active:scale-95"
            >
              <Trash2 size={12} className="sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        ))}
        
        {conversations.length === 0 && (
          <div className="text-center py-6 sm:py-8 text-gray-500">
            <MessageSquare size={40} className="sm:w-12 sm:h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-xs sm:text-sm">No conversations yet</p>
            <p className="text-xs">Start a new chat to begin</p>
          </div>
        )}
      </div>
    </div>
  );
}