import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, MessageCircle, Heart, Image as ImageIcon, Smile, 
  Info, Phone, Video, ChevronLeft, Search, CheckCheck, Compass, Sparkles
} from 'lucide-react';
import { ChatThread, User, Message } from '../types';

interface DirectMessageViewProps {
  threads: ChatThread[];
  currentUser: User;
  onSendMessage: (threadId: string, text: string, type?: 'text' | 'image' | 'heart') => void;
  onSelectUser: (username: string) => void;
  isDarkMode: boolean;
  onTriggerSimulatedReply: (threadId: string) => void;
}

export default function DirectMessageView({
  threads,
  currentUser,
  onSendMessage,
  onSelectUser,
  isDarkMode,
  onTriggerSimulatedReply,
}: DirectMessageViewProps) {
  const [activeThreadId, setActiveThreadId] = useState<string>(threads[0]?.id || '');
  const [inputText, setInputText] = useState('');
  const [searchContact, setSearchContact] = useState('');
  const [mobileActiveMode, setMobileActiveMode] = useState<'threads' | 'chat'>('threads');
  const [typingState, setTypingState] = useState<{ [threadId: string]: boolean }>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find(t => t.id === activeThreadId);

  // Auto-scroll messages to bottom whenever new items are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages?.length, typingState[activeThreadId]]);

  const handleThreadSelect = (id: string) => {
    setActiveThreadId(id);
    setMobileActiveMode('chat');
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() === '' || !activeThreadId) return;

    onSendMessage(activeThreadId, inputText, 'text');
    setInputText('');

    // Trigger typing simulation with dynamic reply
    simulateTypingAndReply(activeThreadId);
  };

  const handleSendHeart = () => {
    if (!activeThreadId) return;
    onSendMessage(activeThreadId, '❤️', 'heart');
    simulateTypingAndReply(activeThreadId);
  };

  const handleSendImagePreset = () => {
    if (!activeThreadId) return;
    const presets = [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=400',
    ];
    const picked = presets[Math.floor(Math.random() * presets.length)];
    onSendMessage(activeThreadId, picked, 'image');
    simulateTypingAndReply(activeThreadId);
  };

  const simulateTypingAndReply = (threadId: string) => {
    // Show typing after 1.2s
    setTimeout(() => {
      setTypingState(prev => ({ ...prev, [threadId]: true }));
      
      // Send actual reply after another 1.8s
      setTimeout(() => {
        setTypingState(prev => ({ ...prev, [threadId]: false }));
        onTriggerSimulatedReply(threadId);
      }, 1800);
    }, 1200);
  };

  // Filter threads
  const filteredThreads = threads.filter(t => 
    t.participant.username.toLowerCase().includes(searchContact.toLowerCase()) || 
    t.participant.fullName.toLowerCase().includes(searchContact.toLowerCase())
  );

  return (
    <div 
      id="messages-view-container" 
      className="max-w-[975px] mx-auto h-[calc(100vh-56px)] md:h-[86vh] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl flex overflow-hidden shadow-sm"
    >
      
      {/* LEFT COLUMN: Chat threads inbox pane */}
      <div 
        id="chats-threads-column"
        className={`w-full md:w-[349px] border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-start shrink-0 ${
          mobileActiveMode === 'chat' ? 'hidden md:flex' : 'flex'
        }`}
      >
        {/* Inbox header current username label */}
        <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <span className="font-bold text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 select-none">
            {currentUser.username}
            <Sparkles className="w-4 h-4 text-sky-500 animate-pulse" />
          </span>
        </div>

        {/* Search contacts bar */}
        <div className="p-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchContact}
              onChange={(e) => setSearchContact(e.target.value)}
              className="w-full bg-zinc-100 dark:bg-zinc-800 py-1.8 pl-8 pr-3 rounded-lg text-xs border-0 outline-none focus:ring-1 focus:ring-sky-500"
              id="message-contact-search"
            />
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-400" />
          </div>
        </div>

        {/* Threads list scroll zone */}
        <div className="flex-1 overflow-y-auto">
          {filteredThreads.length === 0 ? (
            <div className="text-center py-20 text-zinc-400 text-xs">
              No threads match your search.
            </div>
          ) : (
            filteredThreads.map((thread) => {
              const lastMsg = thread.messages[thread.messages.length - 1];
              const isSelected = thread.id === activeThreadId;
              const hasUnread = thread.unreadCount > 0;

              return (
                <button
                  key={thread.id}
                  id={`thread-select-btn-${thread.id}`}
                  onClick={() => handleThreadSelect(thread.id)}
                  className={`w-full flex items-center gap-3.5 p-3.5 text-left border-b border-zinc-50 dark:border-zinc-800/40 transition-colors ${
                    isSelected 
                      ? 'bg-zinc-100 dark:bg-zinc-800' 
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-850'
                  }`}
                >
                  <div className="relative">
                    <img
                      src={thread.participant.avatarUrl}
                      alt={thread.participant.username}
                      className="w-12 h-12 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Active dynamic indicator dot */}
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-zinc-900 rounded-full" />
                  </div>

                  <div className="flex-1 min-w-0 pr-1">
                    <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1">
                      {thread.participant.username}
                      {thread.participant.isVerified && (
                        <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                      )}
                    </p>
                    <p className={`text-xs truncate mr-2 ${
                      hasUnread ? 'text-zinc-950 dark:text-zinc-100 font-bold' : 'text-zinc-450 dark:text-zinc-400'
                    }`}>
                      {lastMsg?.type === 'image' ? 'Sent a photo' : lastMsg?.type === 'heart' ? '❤️' : lastMsg?.text}
                    </p>
                  </div>

                  {hasUnread && (
                    <span className="w-2.5 h-2.5 bg-rose-500 rounded-full shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Chat box visual panel */}
      {activeThread ? (
        <div 
          id="chat-box-pane"
          className={`flex-1 flex flex-col h-full bg-zinc-50 dark:bg-zinc-90 w-full ${
            mobileActiveMode === 'threads' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Header row */}
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between pr-5">
            <div className="flex items-center gap-3">
              {/* Back to threads list only on mobile */}
              <button 
                onClick={() => setMobileActiveMode('threads')}
                className="p-1 rounded-lg text-zinc-650 dark:text-zinc-350 hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hidden transition"
                id="back-to-inbox-mobile-btn"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img
                src={activeThread.participant.avatarUrl}
                alt={activeThread.participant.username}
                onClick={() => onSelectUser(activeThread.participant.username)}
                className="w-10 h-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-750 cursor-pointer"
                referrerPolicy="no-referrer"
              />
              <div className="overflow-hidden">
                <p 
                  onClick={() => onSelectUser(activeThread.participant.username)}
                  className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  {activeThread.participant.username}
                  {activeThread.participant.isVerified && (
                    <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                  )}
                </p>
                <span className="text-[10px] text-green-500 font-semibold block leading-none select-none">
                  Active now
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-zinc-650 dark:text-zinc-350">
              <button 
                id="chat-phone-btn"
                onClick={() => alert(`Starting video calling simulation with ${activeThread.participant.fullName}...`)}
                className="hover:text-zinc-950 dark:hover:text-zinc-100 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <Phone className="w-4.5 h-4.5" />
              </button>
              <button 
                id="chat-video-btn"
                onClick={() => alert(`Starting video calling simulation with ${activeThread.participant.fullName}...`)}
                className="hover:text-zinc-950 dark:hover:text-zinc-100 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <Video className="w-4.5 h-4.5" />
              </button>
              <button 
                id="chat-info-btn"
                onClick={() => onSelectUser(activeThread.participant.username)}
                className="hover:text-zinc-950 dark:hover:text-zinc-100 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <Info className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Core messages list scroll region */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-zinc-50 dark:bg-zinc-950">
            {activeThread.messages.map((item) => {
              const isMe = item.senderId === currentUser.id;
              
              return (
                <div 
                  key={item.id} 
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-xs text-left shadow-xs ${
                    isMe 
                      ? 'bg-sky-500 text-white rounded-br-none' 
                      : 'bg-white dark:bg-zinc-850 text-zinc-900 dark:text-zinc-100 rounded-bl-none border border-zinc-150 dark:border-zinc-800'
                  }`}>
                    {/* Render message body content based on type */}
                    {item.type === 'image' ? (
                      <div className="rounded-lg overflow-hidden border border-zinc-100 shadow-sm max-w-[200px]">
                        <img 
                          src={item.text} 
                          alt="Sent visualization" 
                          className="w-full object-cover aspect-video"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : item.type === 'heart' ? (
                      <span className="text-3xl animate-bounce block">{item.text}</span>
                    ) : (
                      <p className="leading-relaxed whitespace-pre-wrap font-sans">{item.text}</p>
                    )}
                    
                    {/* Date stamp detail */}
                    <span className={`text-[9px] block mt-1 hover:underline cursor-pointer ${
                      isMe ? 'text-white/80 text-right' : 'text-zinc-400 text-left'
                    }`}>
                      {item.createdAt}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Simulated typing indicator */}
            {typingState[activeThreadId] && (
              <div className="flex justify-start items-center gap-3 animate-in fade-in transition duration-300">
                <img
                  src={activeThread.participant.avatarUrl}
                  alt={activeThread.participant.username}
                  className="w-6 h-6 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-white dark:bg-zinc-850 rounded-2xl rounded-bl-none py-2.5 px-4 flex gap-1.5 items-center justify-center border border-zinc-150 dark:border-zinc-800">
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom active chat input message form */}
          <form 
            onSubmit={handleSendText}
            className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3.5 pr-5"
          >
            <div className="flex items-center gap-2.5 text-zinc-500">
              {/* Preset Image simulation sender */}
              <button
                type="button"
                onClick={handleSendImagePreset}
                className="hover:text-zinc-805 dark:hover:text-zinc-200 p-1 rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-805 transition"
                title="Send preset photo mockup"
                id="dm-image-preset-btn"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 py-2.5 pl-4 pr-12 rounded-full text-xs text-zinc-950 dark:text-zinc-50 border-0 outline-none focus:ring-1 focus:ring-sky-500"
                id="dm-text-input"
              />
              {inputText.trim() !== '' && (
                <button
                  type="submit"
                  id="dm-send-submit"
                  className="absolute right-3.5 top-2.5 text-xs font-bold text-sky-500 hover:text-sky-700"
                >
                  Send
                </button>
              )}
            </div>

            {/* Direct heart trigger send */}
            <button
              type="button"
              onClick={handleSendHeart}
              className="text-rose-500 hover:scale-125 transition active:scale-95"
              title="Send Heart"
              id="dm-heart-send-btn"
            >
              <Heart className="w-5.5 h-5.5 fill-current" />
            </button>
          </form> 
        </div>
      ) : (
        // Fallback pane if no active thread (e.g. empty queue)
        <div id="dm-fallback-pane" className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-6 text-zinc-500 bg-zinc-50 dark:bg-zinc-955">
          <div className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-400 rounded-full">
            <MessageCircle className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Your messages</h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-[220px]">Send private photos and messages to a friend or group.</p>
          </div>
        </div>
      )}
    </div>
  );
}
