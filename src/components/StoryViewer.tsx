import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, ChevronLeft, ChevronRight, Send, Heart } from 'lucide-react';
import { Story, User, Message } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface StoryViewerProps {
  stories: Story[];
  initialUserIndex: number;
  onClose: () => void;
  onSendMessageToUser: (user: User, text: string) => void;
}

export default function StoryViewer({
  stories,
  initialUserIndex,
  onClose,
  onSendMessageToUser,
}: StoryViewerProps) {
  const [currentUserIndex, setCurrentUserIndex] = useState(initialUserIndex);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const duration = 5000; // 5 seconds per slide

  const currentStory = stories[currentUserIndex];
  const totalSlides = currentStory?.slides?.length || 0;
  const currentSlide = currentStory?.slides?.[currentSlideIndex];

  // Reset slide index when user story changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setProgress(0);
  }, [currentUserIndex]);

  // Handle progress timer
  useEffect(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    if (!isPlaying || !currentSlide) return;

    const intervalStep = 100; // update progress every 100ms
    const stepIncrement = (intervalStep / duration) * 100;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNextSlide();
          return 0;
        }
        return prev + stepIncrement;
      });
    }, intervalStep);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, currentSlideIndex, currentUserIndex]);

  const handleNextSlide = () => {
    setProgress(0);
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    } else {
      // Go to next user's stories
      if (currentUserIndex < stories.length - 1) {
        setCurrentUserIndex((prev) => prev + 1);
      } else {
        // No more stories, close
        onClose();
      }
    }
  };

  const handlePrevSlide = () => {
    setProgress(0);
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    } else {
      // Go to previous user's stories
      if (currentUserIndex > 0) {
        setCurrentUserIndex((prev) => prev - 1);
        // Start from last slide of previous user
        const prevStory = stories[currentUserIndex - 1];
        setCurrentSlideIndex(prevStory.slides.length - 1);
      } else {
        // Already at the first slide of first story, reset progress
        setProgress(0);
      }
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyText.trim() === '') return;
    
    // Send response
    onSendMessageToUser(currentStory.user, `Replied to your story: "${replyText}"`);
    setReplyText('');
    
    // Quick notification animation/alert
    const toast = document.createElement('div');
    toast.className = "fixed bottom-24 left-1/2 -translate-x-1/2 bg-zinc-800 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg z-50 animate-bounce";
    toast.textContent = "Reply sent to direct messages!";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (!currentStory || !currentSlide) return null;

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-0 md:p-4 select-none">
      
      {/* Desktop Close Button top-right */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white p-2 hover:bg-white/10 rounded-full transition hidden md:block z-50"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Main Story Stage Container */}
      <div className="relative w-full max-w-[480px] h-full md:h-[84vh] md:max-h-[820px] aspect-[9/16] bg-zinc-950 md:rounded-xl overflow-hidden flex flex-col justify-between shadow-2xl">
        
        {/* Story Progress Indicators */}
        <div className="absolute top-3 left-0 right-0 px-2 flex gap-1.5 z-25">
          {currentStory.slides.map((slide, idx) => {
            let storyProgress = 0;
            if (idx < currentSlideIndex) storyProgress = 100;
            if (idx === currentSlideIndex) storyProgress = progress;
            
            return (
              <div 
                key={slide.id} 
                className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div 
                  className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                  style={{ width: `${storyProgress}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* Top Header details inside Story */}
        <div className="absolute top-6 left-0 right-0 px-4 flex items-center justify-between z-20 text-white">
          <div className="flex items-center gap-2.5">
            <img 
              src={currentStory.user.avatarUrl} 
              alt={currentStory.user.username} 
              className="w-8.5 h-8.5 rounded-full object-cover border border-white/20"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-semibold flex items-center gap-1">
                {currentStory.user.username}
                {currentStory.user.isVerified && (
                  <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white">✓</span>
                )}
              </p>
              <p className="text-[10px] text-white/70">Story updated</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              id="story-play-pause-btn"
              onClick={togglePlayPause}
              className="p-1 hover:bg-white/10 rounded text-white"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            
            {/* Mobile close trigger inside header */}
            <button 
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded text-white md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Story Screen Media Body */}
        <div className="flex-1 w-full h-full relative flex items-center justify-center">
          
          {/* Main Visual background img */}
          <img 
            key={currentSlide.id}
            src={currentSlide.url} 
            alt="Instagram story element" 
            className="w-full h-full object-cover"
            style={{ pointerEvents: 'none' }}
            referrerPolicy="no-referrer"
          />

          {/* Left / Right click-to-nav zones overlaying screen */}
          <div className="absolute inset-0 flex">
            <div 
              id="story-left-zone"
              onClick={handlePrevSlide} 
              className="w-1/3 h-full cursor-w-resize" 
              title="Previous Slide"
            />
            <div 
              id="story-right-zone"
              onClick={handleNextSlide} 
              className="w-2/3 h-full cursor-e-resize"
              title="Next Slide"
            />
          </div>

          {/* Side arrow nav helper hooks (only on desktop sizes) */}
          <button 
            onClick={handlePrevSlide}
            className="absolute -left-14 top-1/2 -translate-y-1/2 p-2 bg-zinc-800/60 text-white rounded-full hover:bg-zinc-800/90 transition hidden md:flex"
            title="Previous Story"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={handleNextSlide}
            className="absolute -right-14 top-1/2 -translate-y-1/2 p-2 bg-zinc-800/60 text-white rounded-full hover:bg-zinc-800/90 transition hidden md:flex"
            title="Next Story"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Bar: Action & reply directly */}
        <div className="p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent w-full z-20 flex items-center gap-3">
          <form onSubmit={handleSendReply} className="flex-1 flex items-center gap-2 pb-2 md:pb-0">
            <input 
              type="text" 
              placeholder={`Reply to ${currentStory.user.username}...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onFocus={() => setIsPlaying(false)}
              onBlur={() => setIsPlaying(true)}
              className="flex-1 bg-transparent border border-white/40 focus:border-white rounded-full px-4 py-2 text-sm text-white placeholder-white/60 outline-none transition"
              id="story-reply-input"
            />
            {replyText && (
              <button 
                type="submit"
                id="story-reply-submit"
                className="p-2 cursor-pointer bg-sky-500 rounded-full text-white hover:bg-sky-600 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </form>

          <button 
            id="story-heart-like-btn"
            onClick={() => setIsLiked(!isLiked)}
            className="p-2 bg-transparent text-white focus:outline-none transition group"
          >
            <Heart 
              className={`w-6 h-6 transition-all group-hover:scale-110 ${
                isLiked ? 'fill-rose-500 stroke-rose-500 scale-125' : 'text-white'
              }`} 
            />
          </button>
        </div>
      </div>
    </div>
  );
}
