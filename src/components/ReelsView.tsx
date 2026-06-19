import React, { useState, useRef } from 'react';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreVertical, Volume2, 
  VolumeX, Music, UserCheck, HeartHandshake, Disc
} from 'lucide-react';
import { Post, User } from '../types';

interface ReelsViewProps {
  posts: Post[];
  currentUser: User;
  onSelectUser: (username: string) => void;
  onPostLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
}

export default function ReelsView({
  posts,
  currentUser,
  onSelectUser,
  onPostLike,
  onAddComment,
}: ReelsViewProps) {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [showCommentsId, setShowCommentsId] = useState<string | null>(null);

  // Filter out some distinct posts to act as longer vertical video reels
  const reelsFeed = posts.slice(0, 4);

  const handleNextReel = () => {
    if (activeReelIdx < reelsFeed.length - 1) {
      setActiveReelIdx(prev => prev + 1);
      setShowCommentsId(null);
    }
  };

  const handlePrevReel = () => {
    if (activeReelIdx > 0) {
      setActiveReelIdx(prev => prev - 1);
      setShowCommentsId(null);
    }
  };

  const handleSendComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (commentText.trim() === '') return;
    onAddComment(postId, commentText);
    setCommentText('');
  };

  const activeReel = reelsFeed[activeReelIdx];

  if (!activeReel) return null;

  return (
    <div id="reels-view-stage" className="max-w-[480px] mx-auto pb-16 px-4 md:px-0 flex flex-col items-center">
      
      {/* Scroll instruction indicator */}
      <div className="w-full flex justify-between items-center px-2 py-3 text-xs text-zinc-400 font-medium">
        <span>Reel {activeReelIdx + 1} of {reelsFeed.length}</span>
        <div className="flex gap-2">
          <button 
            onClick={handlePrevReel} 
            disabled={activeReelIdx === 0}
            className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-650 dark:text-zinc-350 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 select-none cursor-pointer"
          >
            Prev
          </button>
          <button 
            onClick={handleNextReel} 
            disabled={activeReelIdx === reelsFeed.length - 1}
            className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-650 dark:text-zinc-350 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 select-none cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>

      {/* Reel Shell Container */}
      <div className="relative w-full aspect-[9/16] bg-zinc-950 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-end">
        
        {/* Main background mockup media (with zoom on play) */}
        <img 
          src={activeReel.imageUrl} 
          alt="Reel content mockup" 
          className="absolute inset-0 w-full h-full object-cover brightness-90 saturate-105 active:scale-105 transition duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Global Sound controller overlay */}
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white z-20 transition"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
        </button>

        {/* Backdrop vignette shadow gradient bottom */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10 pointers-events-none" />

        {/* Right Action floating rail */}
        <div className="absolute right-3.5 bottom-16 flex flex-col gap-5 items-center z-20 text-white">
          
          {/* Like */}
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => onPostLike(activeReel.id)}
              className="p-3 bg-black/40 hover:bg-black/60 rounded-full hover:scale-110 active:scale-95 transition"
            >
              <Heart className={`w-5.5 h-5.5 ${activeReel.isLiked ? 'fill-rose-500 stroke-rose-500' : 'text-white'}`} />
            </button>
            <span className="text-[10px] font-bold tracking-tight drop-shadow">
              {activeReel.likesCount >= 1000 ? `${(activeReel.likesCount / 1000).toFixed(1)}k` : activeReel.likesCount}
            </span>
          </div>

          {/* Comment toggle */}
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => setShowCommentsId(showCommentsId === activeReel.id ? null : activeReel.id)}
              className="p-3 bg-black/40 hover:bg-black/60 rounded-full hover:scale-110 active:scale-95 transition"
            >
              <MessageCircle className="w-5.5 h-5.5" />
            </button>
            <span className="text-[10px] font-bold tracking-tight drop-shadow">
              {activeReel.comments?.length || 0}
            </span>
          </div>

          {/* Share */}
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => {
                const toast = document.createElement('div');
                toast.className = "fixed bottom-24 left-1/2 -translate-x-1/2 bg-zinc-800 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg z-50 animate-bounce";
                toast.textContent = "Reel link copied!";
                document.body.appendChild(toast);
                setTimeout(() => toast.remove(), 2000);
              }}
              className="p-3 bg-black/40 hover:bg-black/60 rounded-full hover:scale-110 active:scale-95 transition"
            >
              <Send className="w-5.5 h-5.5" />
            </button>
            <span className="text-[10px] font-bold tracking-tight drop-shadow">Share</span>
          </div>

          {/* Audio label sticker spun animation */}
          <div className="flex flex-col items-center mt-2.5">
            <div className={`p-1.5 bg-black/40 border border-white/25 rounded-full ${!isMuted ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
              <Disc className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Bottom Details panel left */}
        <div className="absolute left-4 bottom-4 right-14 z-20 text-white flex flex-col gap-3.5 text-left">
          {/* User profile card row */}
          <div className="flex items-center gap-2.5">
            <img 
              src={activeReel.user.avatarUrl} 
              alt={activeReel.user.username} 
              onClick={() => onSelectUser(activeReel.user.username)}
              className="w-8.5 h-8.5 rounded-full object-cover border border-white/20 hover:opacity-90 transition cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-semibold flex items-center gap-1 select-none">
                <span onClick={() => onSelectUser(activeReel.user.username)} className="hover:underline cursor-pointer">{activeReel.user.username}</span>
                {activeReel.user.isVerified && (
                  <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                )}
              </p>
              <p className="text-[9px] text-white/75 font-medium leading-none">Original audio</p>
            </div>
            
            <button className="text-[11px] font-semibold border border-white/40 hover:bg-white/10 rounded-lg px-2.5 py-1 transition select-none tracking-tight">
              Follow
            </button>
          </div>

          {/* Caption text details */}
          <div>
            <p className="text-xs text-white/95 leading-relaxed line-clamp-2 select-text font-serif">
              {activeReel.caption}
            </p>
          </div>

          {/* Music track ticker label */}
          <div className="flex items-center gap-1 text-[11px] font-medium bg-black/30 w-fit rounded px-2.5 py-1 text-white/90">
            <Music className="w-3.5 h-3.5" />
            <div className="truncate max-w-[140px] select-none">
              <span>original_audio • @{activeReel.user.username}</span>
            </div>
          </div>
        </div>

        {/* Comments Side Drawers for reels (Overlaying directly from bottom of reel container) */}
        {showCommentsId === activeReel.id && (
          <div className="absolute inset-x-0 bottom-0 top-[25%] bg-zinc-950 border-t border-zinc-800 z-30 rounded-t-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Comments</span>
              <button 
                onClick={() => setShowCommentsId(null)}
                className="text-zinc-400 hover:text-white text-xs select-none"
              >
                Close
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto py-3 pr-1 gap-3.5 flex flex-col text-left">
              {activeReel.comments?.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-6">No comments on this audio reel. Be the first to reply!</p>
              ) : (
                activeReel.comments.map((comment) => (
                  <div key={comment.id} className="text-xs flex gap-2">
                    <div className="font-semibold text-white cursor-pointer select-none" onClick={() => onSelectUser(comment.username)}>@{comment.username}</div>
                    <div className="text-zinc-300 flex-1">{comment.text}</div>
                  </div>
                ))
              )}
            </div>

            {/* Form */}
            <form onSubmit={(e) => handleSendComment(e, activeReel.id)} className="flex items-center gap-2 border-t border-zinc-855 pt-3">
              <input 
                type="text" 
                placeholder="Write message comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 bg-zinc-850 text-xs text-white rounded-lg p-2 outlined-none focus:ring-1 focus:ring-sky-500"
                id={`comment-reel-input-${activeReel.id}`}
              />
              <button 
                type="submit"
                id={`comment-reel-submit-btn-${activeReel.id}`}
                className="text-xs text-sky-500 font-bold hover:text-sky-400 cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
