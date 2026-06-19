import React from 'react';
import { X, Heart, MessageSquare, UserPlus, Check } from 'lucide-react';
import { NotificationItem, Post } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  onSelectUser: (username: string) => void;
  onSelectPost: (post: Post) => void;
  onToggleFollowingUser: (username: string) => void;
}

export default function NotificationsDrawer({
  isOpen,
  onClose,
  notifications,
  setNotifications,
  onSelectUser,
  onSelectPost,
  onToggleFollowingUser,
}: NotificationsDrawerProps) {

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleFollowToggle = (username: string, id: string) => {
    onToggleFollowingUser(username);
    setNotifications(prev => prev.map(n => {
      if (n.id === id) {
        return {
          ...n,
          isFollowedBack: !n.isFollowedBack
        };
      }
      return n;
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop on mobile screens to dismiss */}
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
            <div className="px-6 pb-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold font-sans text-zinc-950 dark:text-zinc-50">Notifications</h2>
                <p className="text-xs text-zinc-400 mt-1">Updates on your activity and audience</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={onClose}
                  className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Actions Bar */}
            {notifications.length > 0 && (
              <div className="px-6 py-2 bg-zinc-50 dark:bg-zinc-800/20 border-b border-zinc-100 dark:border-zinc-850 flex items-center justify-between text-xs text-zinc-500">
                <button 
                  onClick={handleMarkAllRead}
                  className="font-medium hover:text-zinc-900 dark:hover:text-zinc-200 transition"
                >
                  Mark all as read
                </button>
                <button 
                  onClick={handleClearAll}
                  className="font-medium text-rose-500 hover:text-rose-700 transition"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                  <div className="w-14 h-14 rounded-full border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-650">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">No notifications yet</h4>
                    <p className="text-xs text-zinc-400 max-w-[200px] mt-1">When someone likes or comments on your posts, you'll see them here.</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`flex items-start gap-3 p-2 rounded-lg transition-colors relative ${
                        notif.isRead ? 'opacity-85' : 'bg-sky-50/20 dark:bg-zinc-800/30'
                      }`}
                    >
                      {/* Unread indicator */}
                      {!notif.isRead && (
                        <span className="w-2 h-2 rounded-full bg-blue-500 absolute top-1.5 left-1" />
                      )}

                      {/* Notifier Avatar */}
                      <img
                        src={notif.user.avatarUrl}
                        alt={notif.user.username}
                        onClick={() => {
                          onSelectUser(notif.user.username);
                          onClose();
                        }}
                        className="w-10 h-10 rounded-full object-cover border border-zinc-100 dark:border-zinc-800 cursor-pointer hover:opacity-90 transition"
                        referrerPolicy="no-referrer"
                      />

                      {/* Notification details */}
                      <div className="flex-1 min-w-0 text-sm">
                        <span 
                          onClick={() => {
                            onSelectUser(notif.user.username);
                            onClose();
                          }}
                          className="font-semibold text-zinc-950 dark:text-zinc-50 hover:underline cursor-pointer mr-1 inline-block"
                        >
                          {notif.user.username}
                        </span>
                        <span className="text-zinc-600 dark:text-zinc-300">
                          {notif.text}
                        </span>
                        <span className="text-[10px] text-zinc-400 ml-1 whitespace-nowrap block">
                          {notif.createdAt} ago
                        </span>
                      </div>

                      {/* Action trigger: Follow Back vs Post preview */}
                      <div className="flex items-center justify-end ml-1">
                        {notif.type === 'follow' ? (
                          <button
                            id={`follow-back-btn-${notif.id}`}
                            onClick={() => handleFollowToggle(notif.user.username, notif.id)}
                            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                              notif.isFollowedBack
                                ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300'
                                : 'bg-sky-500 text-white hover:bg-sky-600'
                            }`}
                          >
                            {notif.isFollowedBack ? 'Following' : 'Follow Back'}
                          </button>
                        ) : notif.post ? (
                          <img
                            src={notif.post.imageUrl}
                            alt="post preview"
                            onClick={() => {
                              if (notif.post) {
                                onSelectPost(notif.post);
                                onClose();
                              }
                            }}
                            className="w-10 h-10 object-cover rounded cursor-pointer border border-zinc-250 dark:border-zinc-850 hover:opacity-85 transition"
                            referrerPolicy="no-referrer"
                          />
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
