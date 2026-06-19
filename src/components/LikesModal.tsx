import React from 'react';
import { X } from 'lucide-react';
import { User, Post } from '../types';

interface LikesModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  onSelectUser: (username: string) => void;
  onToggleFollowingUser: (username: string) => void;
  mockUsers: User[];
  isUserFollowingMap: { [username: string]: boolean };
}

export default function LikesModal({
  post,
  isOpen,
  onClose,
  onSelectUser,
  onToggleFollowingUser,
  mockUsers,
  isUserFollowingMap,
}: LikesModalProps) {
  if (!isOpen) return null;

  // Derive which accounts are shown
  // Matches post.likesList, falls back to a few random mock users
  const likesUsernames = post.likesList || ['tech_rivera', 'elena_kitchen', 'exploresarah'];
  const matchedUsers = mockUsers.filter(u => likesUsernames.includes(u.username));

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 select-none">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl w-full max-w-[400px] shadow-2xl z-20 overflow-hidden flex flex-col font-sans text-left">
        {/* Header */}
        <div className="p-4 border-b border-zinc-150 dark:border-zinc-800 flex items-center justify-between">
          <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-50">Likes</span>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-250 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Users list roll */}
        <div className="flex-1 overflow-y-auto max-h-[350px] p-4 space-y-4">
          {matchedUsers.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-6">No accounts details available.</p>
          ) : (
            matchedUsers.map((user) => {
              const isFollowing = !!isUserFollowingMap[user.username];
              return (
                <div key={user.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user.avatarUrl} 
                      alt={user.username} 
                      onClick={() => {
                        onSelectUser(user.username);
                        onClose();
                      }}
                      className="w-10 h-10 rounded-full object-cover border border-zinc-150 cursor-pointer"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p 
                        onClick={() => {
                          onSelectUser(user.username);
                          onClose();
                        }}
                        className="text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        {user.username}
                        {user.isVerified && (
                          <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                        )}
                      </p>
                      <p className="text-[10px] text-zinc-400 font-medium leading-none">{user.fullName}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleFollowingUser(user.username)}
                    className={`text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all ${
                      isFollowing 
                        ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-305'
                        : 'bg-sky-500 text-white hover:bg-sky-650'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
