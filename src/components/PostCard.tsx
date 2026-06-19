import React, { useState, useRef } from 'react';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile, 
  Check, Volume2, UserPlus, AlertCircle
} from 'lucide-react';
import { Post, Comment, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface PostCardProps {
  key?: any;
  post: Post;
  currentUser: User;
  onSelectUser: (username: string) => void;
  onPostLike: (postId: string) => void;
  onPostSave: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onOpenLikesModal: (post: Post) => void;
}

export default function PostCard({
  post,
  currentUser,
  onSelectUser,
  onPostLike,
  onPostSave,
  onAddComment,
  onOpenLikesModal,
}: PostCardProps) {
  const [commentText, setCommentText] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);
  const [showHeartPop, setShowHeartPop] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const lastTapRef = useRef<number>(0);
  const commentInputRef = useRef<HTMLInputElement>(null);

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_PRESS_DELAY) {
      if (!post.isLiked) {
        onPostLike(post.id);
      }
      setShowHeartPop(true);
      setTimeout(() => setShowHeartPop(false), 800);
    }
    lastTapRef.current = now;
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() === '') return;
    onAddComment(post.id, commentText);
    setCommentText('');
    setShowEmojiPicker(false);
  };

  const handleEmojiClick = (emoji: string) => {
    setCommentText(prev => prev + emoji);
    commentInputRef.current?.focus();
  };

  const handleShareClick = () => {
    setShowShareToast(true);
    navigator.clipboard?.writeText?.(window.location.href);
    setTimeout(() => {
      setShowShareToast(false);
    }, 2000);
  };

  const emojis = ['❤️', '🙌', '🔥', '😂', '👏', '😍', '✨', '💯'];
  const baseComments = post.comments || [];
  const commentsToDisplay = showAllComments ? baseComments : baseComments.slice(-2);

  return (
    <article 
      id={`post-card-${post.id}`}
      className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 md:rounded-lg mb-4 select-none relative overflow-visible"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between p-3.5 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <img
            src={post.user.avatarUrl}
            alt={post.user.username}
            onClick={() => onSelectUser(post.user.username)}
            className="w-8.5 h-8.5 rounded-full object-cover border border-zinc-150 dark:border-zinc-750 cursor-pointer hover:opacity-90 transition"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <div className="flex items-center gap-1">
              <span
                onClick={() => onSelectUser(post.user.username)}
                className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer select-none"
              >
                {post.user.username}
              </span>
              {post.user.isVerified && (
                <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white">✓</span>
              )}
            </div>
            {post.location && (
              <span id={`post-location-${post.id}`} className="text-[10px] text-zinc-500 block leading-tight truncate">
                {post.location}
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <button 
            id={`post-options-btn-${post.id}`}
            onClick={() => setShowOptions(!showOptions)}
            className="p-1 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {/* Options Dropdown */}
          {showOptions && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowOptions(false)} />
              <div className="absolute right-0 top-8 bg-white dark:bg-zinc-850 shadow-xl border border-zinc-200 dark:border-zinc-750 rounded-lg py-1.5 w-44 z-20 overflow-hidden text-sm">
                <button 
                  onClick={() => {
                    onPostSave(post.id);
                    setShowOptions(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-850 dark:text-zinc-200"
                >
                  {post.isSaved ? 'Remove from Saved' : 'Save Post'}
                </button>
                <button 
                  onClick={() => {
                    handleShareClick();
                    setShowOptions(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-850 dark:text-zinc-200"
                >
                  Share Link
                </button>
                <button 
                  onClick={() => setShowOptions(false)}
                  className="w-full text-left px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-red-500 font-medium"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Image Body */}
      <div 
        id={`post-image-container-${post.id}`}
        onClick={handleDoubleTap}
        className="relative aspect-square w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover select-none"
          referrerPolicy="no-referrer"
        />

        {/* Big Heart animation pop on double click */}
        <AnimatePresence>
          {showHeartPop && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.25, 0.95, 1], opacity: 1 }}
              exit={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="absolute z-20 text-white drop-shadow-2xl"
              style={{ pointerEvents: 'none' }}
            >
              <Heart className="w-24 h-24 stroke-zinc-900 fill-red-500" strokeWidth={1} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="p-3.5 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button
              id={`post-like-btn-${post.id}`}
              onClick={() => onPostLike(post.id)}
              className="p-0.5 focus:outline-none hover:scale-105 transition"
            >
              <Heart 
                className={`w-6 h-6 transition-colors ${
                  post.isLiked 
                    ? 'fill-rose-500 stroke-rose-500 animate-bounce' 
                    : 'text-zinc-850 dark:text-zinc-200 hover:text-red-500'
                }`} 
              />
            </button>
            <button
              id={`post-comment-btn-${post.id}`}
              onClick={() => commentInputRef.current?.focus()}
              className="p-0.5 focus:outline-none hover:scale-105 transition text-zinc-850 dark:text-zinc-200 hover:text-sky-500"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button
              id={`post-share-btn-${post.id}`}
              onClick={handleShareClick}
              className="p-0.5 focus:outline-none hover:scale-105 transition text-zinc-850 dark:text-zinc-200 hover:text-green-500"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>

          <button
            id={`post-save-btn-${post.id}`}
            onClick={() => onPostSave(post.id)}
            className="p-0.5 focus:outline-none hover:scale-105 transition text-zinc-850 dark:text-zinc-200"
          >
            <Bookmark className={`w-6 h-6 ${post.isSaved ? 'fill-current text-zinc-900 dark:text-white' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        <p 
          onClick={() => onOpenLikesModal(post)}
          className="text-sm font-semibold text-zinc-90 display-inline hover:opacity-80 cursor-pointer text-zinc-900 dark:text-zinc-100"
        >
          {post.likesCount.toLocaleString()} likes
        </p>

        {/* Caption */}
        <div className="mt-1.5 text-sm">
          <span 
            onClick={() => onSelectUser(post.user.username)}
            className="font-semibold text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer mr-2"
          >
            {post.user.username}
          </span>
          <span className="text-zinc-700 dark:text-zinc-300 leading-snug whitespace-pre-wrap">
            {post.caption}
          </span>
        </div>

        {/* Comments Section Toggle */}
        {baseComments.length > 2 && (
          <button
            id={`toggle-comments-${post.id}`}
            onClick={() => setShowAllComments(!showAllComments)}
            className="text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 mt-2 block font-medium transition"
          >
            {showAllComments 
              ? 'Hide comments' 
              : `View all ${baseComments.length} comments`}
          </button>
        )}

        {/* Display Comments list */}
        <div className="flex flex-col gap-1.5 mt-2.5">
          {commentsToDisplay.map((comment) => (
            <div key={comment.id} className="text-xs flex items-start gap-1 justify-between group">
              <div className="flex-1">
                <span 
                  onClick={() => onSelectUser(comment.username)}
                  className="font-semibold text-zinc-950 dark:text-zinc-50 hover:underline cursor-pointer mr-2"
                >
                  {comment.username}
                </span>
                <span className="text-zinc-650 dark:text-zinc-350">{comment.text}</span>
              </div>
              <span className="text-[10px] text-zinc-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap ml-2">
                {comment.createdAt}
              </span>
            </div>
          ))}
        </div>

        {/* Timestamp */}
        <span className="text-[10px] text-zinc-400 uppercase tracking-wide block mt-3">
          {post.createdAt}
        </span>
      </div>

      {/* Write Comment Bar */}
      <form 
        onSubmit={handleCommentSubmit}
        className="border-t border-zinc-100 dark:border-zinc-800 p-3 flex items-center gap-3 relative"
      >
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition"
        >
          <Smile className="w-5.5 h-5.5" />
        </button>

        {/* Quick Emoji list absolute popover */}
        {showEmojiPicker && (
          <div className="absolute bottom-12 left-4 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-xl rounded-xl p-2 flex gap-1.5 z-30 animate-in fade-in slide-in-from-bottom-2">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleEmojiClick(emoji)}
                className="text-lg hover:scale-125 transition active:scale-95"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        <input
          ref={commentInputRef}
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-50 border-0 outline-none placeholder-zinc-400 pr-12 focus:ring-0"
          id={`comment-input-${post.id}`}
        />

        {commentText.trim() !== '' && (
          <button
            type="submit"
            id={`post-comment-btn-submit-${post.id}`}
            className="text-sm font-semibold text-sky-500 hover:text-sky-700 dark:hover:text-sky-400 absolute right-4 transition"
          >
            Post
          </button>
        )}
      </form>

      {/* Share Link Clipboard Toast */}
      {showShareToast && (
        <div id="share-toast" className="absolute bottom-14 left-1/2 -translate-x-1/2 z-40 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border border-zinc-800 px-4 py-2 rounded-full text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-green-500" />
          <span>Post Link copied to clipboard!</span>
        </div>
      )}
    </article>
  );
}
