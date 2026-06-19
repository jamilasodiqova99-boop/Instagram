import React, { useState } from 'react';
import { Search, X, Clock } from 'lucide-react';
import { Post, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  posts: Post[];
  users: User[];
  onSelectUser: (username: string) => void;
  onSelectPost: (post: Post) => void;
}

export default function SearchDrawer({
  isOpen,
  onClose,
  posts,
  users,
  onSelectUser,
  onSelectPost,
}: SearchDrawerProps) {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'exploresarah',
    'minimalist setup',
    'tokyo nocturnes',
  ]);

  const handleClearRecent = () => {
    setRecentSearches([]);
  };

  const handleRemoveRecent = (item: string) => {
    setRecentSearches(recentSearches.filter(s => s !== item));
  };

  const addSearchToRecent = (term: string) => {
    if (!recentSearches.includes(term) && term.trim() !== '') {
      setRecentSearches([term, ...recentSearches.slice(0, 4)]);
    }
  };

  // Searching logic
  const filteredUsers = query.trim() !== '' 
    ? users.filter(u => 
        u.username.toLowerCase().includes(query.toLowerCase()) || 
        u.fullName.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredPosts = query.trim() !== ''
    ? posts.filter(p => 
        p.caption.toLowerCase().includes(query.toLowerCase()) || 
        (p.location && p.location.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop on mobile screens to easily dismiss */}
          <div 
            onClick={onClose}
            className="fixed inset-0 bg-black/20 z-30 md:hidden"
          />

          <motion.div
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-14 md:top-0 left-0 md:left-[72px] right-0 md:right-auto w-full md:w-[396px] h-[calc(100vh-56px)] md:h-screen bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 z-30 shadow-2xl md:shadow-lg flex flex-col pt-4 md:pt-6"
          >
            {/* Header */}
            <div className="px-6 pb-6 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold font-sans text-zinc-950 dark:text-zinc-50">Search</h2>
                <button 
                  onClick={onClose}
                  className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Input container */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search accounts, tags, or locations"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 py-2.5 pl-10 pr-10 rounded-lg text-sm text-zinc-950 dark:text-zinc-50 border-0 outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition"
                  id="search-input-field"
                  autoFocus
                />
                <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-3 p-0.5 rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700">
              {query.trim() === '' ? (
                // Recent Searches
                <div id="recent-search-section">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Recent</span>
                    {recentSearches.length > 0 && (
                      <button 
                        onClick={handleClearRecent}
                        className="text-xs font-semibold text-sky-500 hover:text-sky-700 dark:hover:text-sky-400 transition"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  {recentSearches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">No recent searches.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {recentSearches.map((term, idx) => {
                        // Check if term matches user
                        const matchedUser = users.find(u => u.username === term);
                        return (
                          <div 
                            key={idx}
                            className="flex items-center justify-between group"
                          >
                            <button
                              onClick={() => {
                                setQuery(term);
                                addSearchToRecent(term);
                                matchedUser ? onSelectUser(term) : null;
                              }}
                              className="flex items-center gap-3 text-left flex-1"
                            >
                              <div className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-805 text-zinc-600 dark:text-zinc-400">
                                <Clock className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{term}</p>
                                {matchedUser && <p className="text-xs text-zinc-400">{matchedUser.fullName}</p>}
                              </div>
                            </button>
                            <button
                              onClick={() => handleRemoveRecent(term)}
                              className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                // Search Results
                <div id="search-results-section" className="flex flex-col gap-5">
                  {/* Matching profiles */}
                  {filteredUsers.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Accounts</h3>
                      <div className="flex flex-col gap-3">
                        {filteredUsers.map((user) => (
                          <button
                            key={user.id}
                            onClick={() => {
                              onSelectUser(user.username);
                              addSearchToRecent(user.username);
                              onClose();
                            }}
                            className="flex items-center gap-3 text-left w-full p-1.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition"
                          >
                            <img
                              src={user.avatarUrl}
                              alt={user.username}
                              className="w-10 h-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
                              referrerPolicy="no-referrer"
                            />
                            <div className="overflow-hidden">
                              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
                                {user.username}
                                {user.isVerified && (
                                  <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white">✓</span>
                                )}
                              </p>
                              <p className="text-xs text-zinc-400 truncate">{user.fullName}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching posts */}
                  {filteredPosts.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Posts & Tag Matches</h3>
                      <div className="flex flex-col gap-3">
                        {filteredPosts.map((post) => (
                          <button
                            key={post.id}
                            onClick={() => {
                              onSelectPost(post);
                              addSearchToRecent(post.caption.substring(0, 15));
                              onClose();
                            }}
                            className="flex items-center gap-3 text-left w-full p-1.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition"
                          >
                            <img
                              src={post.imageUrl}
                              alt="search post result"
                              className="w-11 h-11 object-cover rounded-md border border-zinc-200 dark:border-zinc-800"
                              referrerPolicy="no-referrer"
                            />
                            <div className="overflow-hidden flex-1">
                              <p className="text-xs font-semibold text-zinc-400">by @{post.user.username}</p>
                              <p className="text-xs text-zinc-700 dark:text-zinc-300 truncate">{post.caption}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredUsers.length === 0 && filteredPosts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">No results found for "{query}".</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
