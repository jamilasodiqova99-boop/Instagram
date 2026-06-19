import React, { useState, useRef } from 'react';
import { 
  Heart, MessageCircle, Send, Bookmark, X, Smile, Check, 
  MoreHorizontal, Sparkles
} from 'lucide-react';
import { Post, User, Comment } from '../types';

interface PostDetailModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onPostLike: (postId: string) => void;
  onPostSave: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onSelectUser: (username: string) => void;
}

export default function PostDetailModal({
  post,
  isOpen,
  onClose,
  currentUser,
  onPostLike,
  onPostSave,
  onAddComment,
  onSelectUser,
}: PostDetailModalProps) {
  const [commentText, setCommentText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const commentInputRef = useRef<HTMLInputElement>(null);
  const emojis = ['❤️', '🔥', '😂', '👏', '🙌', '😍', '✨', '💯'];

  if (!isOpen) return null;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() === '') return;
    onAddComment(post.id, commentText);
    setCommentText('');
    setShowEmojiPicker(false);
  };

  const handleShareClick = () => {
    setShowToast(true);
    navigator.clipboard?.writeText?.(window.location.href);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/65 z-50 flex items-center justify-center p-4 md:p-10 select-none">
      
      {/* Backdrop overlay */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main Container structure (Responsive visual bento double panel) */}
      <div className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl w-full max-w-[935px] max-h-[92vh] md:h-[82vh] md:max-h-[800px] shadow-2xl z-20 flex flex-col md:flex-row overflow-hidden">
        
        {/* Mobile Header Row */}
        <div className="md:hidden flex items-center justify-between p-3.5 border-b border-zinc-100 dark:border-zinc-800 w-full bg-white dark:bg-zinc-900">
          <div className="flex items-center gap-2.5">
            <img 
              src={post.user.avatarUrl} 
              alt={post.user.username} 
              className="w-8 h-8 rounded-full object-cover border border-zinc-100"
              referrerPolicy="no-referrer"
            />
            <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">{post.user.username}</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X className="w-5 h-5 text-zinc-500" />
          </button>
        </div>

        {/* Desktop Close trigger top-right */}
        <button 
          onClick={onClose}
          className="absolute -top-12 md:-top-14 right-0 md:-right-8 text-white/80 hover:text-white transition hidden md:block"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Panel 1: Main Media (Left on desktop) */}
        <div className="flex-1 bg-black flex items-center justify-center relative min-h-[300px] max-h-[45vh] md:max-h-full overflow-hidden">
          <img 
            src={post.imageUrl} 
            alt={post.caption} 
            className="w-full h-full object-contain pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Panel 2: Interactive Sidebar details (Right on desktop) */}
        <div className="w-full md:w-[405px] border-l border-zinc-200 dark:border-zinc-800 flex flex-col bg-white dark:bg-zinc-950">
          
          {/* Header */}
          <div className="hidden md:flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <img 
                src={post.user.avatarUrl} 
                alt={post.user.username} 
                onClick={() => {
                  onSelectUser(post.user.username);
                  onClose();
                }}
                className="w-9 h-9 rounded-full object-cover border cursor-pointer border-zinc-150 dark:border-zinc-700 hover:opacity-90 transition"
                referrerPolicy="no-referrer"
              />
              <div className="overflow-hidden text-left">
                <span 
                  onClick={() => {
                    onSelectUser(post.user.username);
                    onClose();
                  }}
                  className="font-semibold text-xs text-zinc-955 dark:text-zinc-50 hover:underline cursor-pointer flex items-center gap-1"
                >
                  {post.user.username}
                  {post.user.isVerified && (
                    <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                  )}
                </span>
                {post.location && (
                  <span className="text-[10px] text-zinc-400 block leading-tight truncate">{post.location}</span>
                )}
              </div>
            </div>
          </div>

          {/* Scrolling comments lists section */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50/50 dark:bg-zinc-950/40 text-left">
            {/* Caption item rendered as if it's the first big comment */}
            <div className="flex items-start gap-3">
              <img 
                src={post.user.avatarUrl} 
                alt={post.user.username} 
                onClick={() => {
                  onSelectUser(post.user.username);
                  onClose();
                }}
                className="w-8 h-8 rounded-full object-cover border border-zinc-150 cursor-pointer"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs">
                <span 
                  onClick={() => {
                    onSelectUser(post.user.username);
                    onClose();
                  }}
                  className="font-semibold text-zinc-955 dark:text-zinc-50 mr-2 hover:underline cursor-pointer"
                >
                  {post.user.username}
                </span>
                <span className="text-zinc-700 dark:text-zinc-350 leading-relaxed font-sans">{post.caption}</span>
                <span className="text-[10px] text-zinc-400 block mt-2.5 uppercase tracking-wide">{post.createdAt}</span>
              </div>
            </div>

            <div className="h-[1px] bg-zinc-150 dark:bg-zinc-805" />

            {/* List */}
            {post.comments?.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-zinc-400 text-xs">
                <p className="font-medium">No comments yet</p>
                <p className="text-[10px] text-zinc-450 mt-1">Start the conversation below.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {post.comments.map((comment) => (
                  <div key={comment.id} className="flex items-start gap-3 justify-between group">
                    <div className="flex items-start gap-3 flex-1">
                      <img 
                        src={comment.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150'} 
                        alt={comment.username} 
                        className="w-8 h-8 rounded-full object-cover border border-zinc-100 dark:border-zinc-800"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-xs">
                        <span 
                          onClick={() => {
                            onSelectUser(comment.username);
                            onClose();
                          }}
                          className="font-semibold text-zinc-955 dark:text-zinc-50 mr-2 hover:underline cursor-pointer"
                        >
                          {comment.username}
                        </span>
                        <span className="text-zinc-700 dark:text-zinc-350 leading-relaxed">{comment.text}</span>
                        <div className="flex items-center gap-2.5 mt-2 text-[10px] text-zinc-400">
                          <span>{comment.createdAt}</span>
                          {comment.likes > 0 && <span>{comment.likes} likes</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action buttons & stats panel */}
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-90 w-full text-left">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4 text-zinc-850 dark:text-zinc-200">
                <button onClick={() => onPostLike(post.id)} className="hover:scale-110 transition p-0.5">
                  <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-rose-500 stroke-rose-500' : ''}`} />
                </button>
                <button onClick={() => commentInputRef.current?.focus()} className="hover:scale-110 transition p-0.5">
                  <MessageCircle className="w-6 h-6 hover:text-sky-500" />
                </button>
                <button onClick={handleShareClick} className="hover:scale-110 transition p-0.5">
                  <Send className="w-6 h-6 hover:text-green-500" />
                </button>
              </div>

              <button onClick={() => onPostSave(post.id)} className="hover:scale-110 transition p-0.5 text-zinc-850 dark:text-zinc-200">
                <Bookmark className={`w-6 h-6 ${post.isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 select-none">
              {post.likesCount.toLocaleString()} likes
            </p>
            <span className="text-[10px] text-zinc-400 uppercase tracking-widest block mt-1 select-none">
              {post.createdAt}
            </span>
          </div>

          {/* Comment submission form */}
          <form 
            onSubmit={handleCommentSubmit}
            className="border-t border-zinc-200 dark:border-zinc-800 p-3.5 flex items-center gap-3 relative bg-white dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="text-zinc-400 hover:text-zinc-650 transition"
              id="details-emoji-btn"
            >
              <Smile className="w-5.5 h-5.5" />
            </button>

            {showEmojiPicker && (
              <div className="absolute bottom-12 left-4 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-xl rounded-xl p-2.5 flex gap-2 z-30 animate-in fade-in slide-in-from-bottom-2">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      setCommentText(prev => prev + emoji);
                      commentInputRef.current?.focus();
                    }}
                    className="text-lg hover:scale-115 active:scale-95 transition"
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
              className="flex-1 bg-transparent text-xs text-zinc-950 dark:text-zinc-50 border-0 outline-none placeholder-zinc-400 pr-12 focus:ring-0"
              id="details-comment-text-input"
            />

            {commentText.trim() !== '' && (
              <button
                type="submit"
                id="details-comment-submit-btn"
                className="text-xs font-semibold text-sky-500 hover:text-sky-700 absolute right-4 cursor-pointer"
              >
                Post
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Clip toast links copied */}
      {showToast && (
        <div id="details-toast" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border border-zinc-800 p-2.5 px-4 rounded-full text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-green-500" />
          <span>Post Link copied to clipboard!</span>
        </div>
      )}
    </div>
  );
}
