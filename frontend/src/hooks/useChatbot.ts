import { useState, useCallback } from 'react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  lastMessage: string;
  timestamp: string;
  isActive: boolean;
  tags?: string[];
  createdAt: string;
}

export function useChatbot() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Getting Started',
      messages: [
        {
          id: '1',
          content: 'Hello! How can I help you today?',
          sender: 'bot',
          timestamp: '10:00 AM'
        }
      ],
      lastMessage: 'Hello! How can I help you today?',
      timestamp: '2 min ago',
      isActive: true,
      tags: ['welcome'],
      createdAt: new Date().toISOString()
    }
  ]);
  
  const [currentConversationId, setCurrentConversationId] = useState('1');
  const [isTyping, setIsTyping] = useState(false);

  const getCurrentConversation = useCallback(() => {
    return conversations.find(conv => conv.id === currentConversationId);
  }, [conversations, currentConversationId]);

  const generateBotResponse = (userMessage: string): string => {
    const responses = [
      "That's an interesting question! Let me think about that...",
      "I understand what you're asking. Here's what I think:",
      "Thanks for sharing that with me. From my perspective:",
      "That's a great point! I'd like to add:",
      "I see what you mean. Let me elaborate on that:",
      "Absolutely! Here's how I would approach that:",
      "That's something I've been thinking about too. Consider this:",
      "You've raised an important topic. My thoughts:"
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    return `${randomResponse} You mentioned "${userMessage.slice(0, 30)}${userMessage.length > 30 ? '...' : ''}" - that's definitely worth exploring further.`;
  };

  const generateConversationTitle = (userMessage: string): string => {
    // Extract first few words and capitalize them
    const words = userMessage.trim().split(' ').slice(0, 4);
    if (words.length === 0) return 'New Conversation';
    
    const title = words.map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
    
    return title.length > 30 ? title.slice(0, 30) + '...' : title;
  };

  const updateConversationTimestamp = (conversationId: string) => {
    const now = new Date();
    const timeDiff = now.getTime() - new Date(conversations.find(c => c.id === conversationId)?.createdAt || '').getTime();
    
    let timestamp: string;
    if (timeDiff < 60000) { // Less than 1 minute
      timestamp = 'Just now';
    } else if (timeDiff < 3600000) { // Less than 1 hour
      const minutes = Math.floor(timeDiff / 60000);
      timestamp = `${minutes} min ago`;
    } else if (timeDiff < 86400000) { // Less than 1 day
      const hours = Math.floor(timeDiff / 3600000);
      timestamp = `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const days = Math.floor(timeDiff / 86400000);
      timestamp = `${days} day${days > 1 ? 's' : ''} ago`;
    }
    
    return timestamp;
  };

  const sendMessage = useCallback((content: string) => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessageId = Date.now().toString();
    
    const userMessage: Message = {
      id: newMessageId,
      content,
      sender: 'user',
      timestamp: currentTime
    };

    // Add user message and update title if it's the first user message
    setConversations(prev => prev.map(conv => {
      if (conv.id === currentConversationId) {
        const isFirstUserMessage = conv.messages.filter(m => m.sender === 'user').length === 0;
        const newTitle = isFirstUserMessage ? generateConversationTitle(content) : conv.title;
        
        return {
          ...conv,
          messages: [...conv.messages, userMessage],
          lastMessage: content,
          timestamp: 'Just now',
          title: newTitle
        };
      }
      return conv;
    }));

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot response after delay
    setTimeout(() => {
      const botResponse = generateBotResponse(content);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: currentTime
      };

      setConversations(prev => prev.map(conv => 
        conv.id === currentConversationId
          ? {
              ...conv,
              messages: [...conv.messages, botMessage],
              lastMessage: botResponse,
              timestamp: 'Just now'
            }
          : conv
      ));
      
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  }, [currentConversationId]);

  const selectConversation = useCallback((id: string) => {
    setConversations(prev => prev.map(conv => ({ 
      ...conv, 
      isActive: conv.id === id 
    })));
    setCurrentConversationId(id);
  }, []);

  const createNewConversation = useCallback(() => {
    const newId = Date.now().toString();
    const newConversation: Conversation = {
      id: newId,
      title: 'New Conversation',
      messages: [
        {
          id: '1',
          content: 'Hello! I\'m here to help. What would you like to talk about?',
          sender: 'bot',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      lastMessage: 'Hello! I\'m here to help. What would you like to talk about?',
      timestamp: 'Just now',
      isActive: true,
      tags: [],
      createdAt: new Date().toISOString()
    };

    setConversations(prev => [
      newConversation,
      ...prev.map(conv => ({ ...conv, isActive: false }))
    ]);
    setCurrentConversationId(newId);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(conv => conv.id !== id);
      if (filtered.length === 0) {
        // If no conversations left, create a new one
        const newConversation: Conversation = {
          id: Date.now().toString(),
          title: 'New Conversation',
          messages: [
            {
              id: '1',
              content: 'Hello! How can I help you today?',
              sender: 'bot',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ],
          lastMessage: 'Hello! How can I help you today?',
          timestamp: 'Just now',
          isActive: true,
          tags: [],
          createdAt: new Date().toISOString()
        };
        setCurrentConversationId(newConversation.id);
        return [newConversation];
      }
      
      // If we deleted the active conversation, make the first one active
      if (id === currentConversationId) {
        const newActive = filtered[0];
        setCurrentConversationId(newActive.id);
        return filtered.map((conv, index) => ({ 
          ...conv, 
          isActive: index === 0 
        }));
      }
      
      return filtered;
    });
  }, [currentConversationId]);

  const addTagToConversation = useCallback((conversationId: string, tag: string) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        const existingTags = conv.tags || [];
        if (!existingTags.includes(tag)) {
          return {
            ...conv,
            tags: [...existingTags, tag]
          };
        }
      }
      return conv;
    }));
  }, []);

  const removeTagFromConversation = useCallback((conversationId: string, tag: string) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          tags: (conv.tags || []).filter(t => t !== tag)
        };
      }
      return conv;
    }));
  }, []);

  const exportConversations = useCallback(() => {
    const dataStr = JSON.stringify(conversations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [conversations]);

  const importConversations = useCallback((importedData: Conversation[]) => {
    // Validate imported data
    const validConversations = importedData.filter(conv => 
      conv.id && conv.title && Array.isArray(conv.messages)
    );
    
    if (validConversations.length > 0) {
      setConversations(prev => {
        const merged = [...validConversations, ...prev];
        // Remove duplicates based on ID
        const unique = merged.filter((conv, index, self) => 
          index === self.findIndex(c => c.id === conv.id)
        );
        return unique;
      });
      return true;
    }
    return false;
  }, []);

  return {
    conversations,
    currentConversation: getCurrentConversation(),
    isTyping,
    sendMessage,
    selectConversation,
    createNewConversation,
    deleteConversation,
    addTagToConversation,
    removeTagFromConversation,
    exportConversations,
    importConversations
  };
}