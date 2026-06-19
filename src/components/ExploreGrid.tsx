import React, { useState } from 'react';
import { Heart, MessageCircle, RefreshCw, Layers } from 'lucide-react';
import { Post } from '../types';

interface ExploreGridProps {
  posts: Post[];
  onSelectPost: (post: Post) => void;
}

export default function ExploreGrid({
  posts,
  onSelectPost,
}: ExploreGridProps) {
  const [filterTags, setFilterTags] = useState('All');
  
  const tags = ['All', 'Design', 'Travel', 'Coding', 'Culinary', 'Architecture', 'Aesthetics'];

  // Map keywords in post captions to categorized tabs
  const getCategoryFromPost = (post: Post) => {
    const caption = post.caption.toLowerCase();
    if (caption.includes('iceland') || caption.includes('travel') || caption.includes('national park')) return 'Travel';
    if (caption.includes('setup') || caption.includes('keyboard') || caption.includes('code') || caption.includes('studying')) return 'Coding';
    if (caption.includes('pastry') || caption.includes('baking') || caption.includes('chef') || caption.includes('gourmet')) return 'Culinary';
    if (caption.includes('lines') || caption.includes('architecture') || caption.includes('symmetry')) return 'Architecture';
    if (caption.includes('design') || caption.includes('contrast') || caption.includes('grid')) return 'Design';
    if (caption.includes('tokyo') || caption.includes('rain') || caption.includes('cyberpunk') || caption.includes('neon')) return 'Aesthetics';
    return 'Design'; // default
  };

  const filteredPosts = filterTags === 'All' 
    ? posts 
    : posts.filter(post => getCategoryFromPost(post) === filterTags);

  return (
    <div id="explore-view-container" className="max-w-[975px] mx-auto pb-16 px-4 md:px-0">
      
      {/* Category Tags header pill row */}
      <div className="flex gap-2.5 overflow-x-auto pb-4 pt-1 mb-6 scrollbar-none scroll-smooth">
        {tags.map(tag => {
          const isActive = filterTags === tag;
          return (
            <button
              key={tag}
              onClick={() => setFilterTags(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                isActive 
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950' 
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-350 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-400">
          <p className="text-sm font-semibold">No content available for "{filterTags}" categorization.</p>
          <button 
            onClick={() => setFilterTags('All')}
            className="text-xs text-sky-500 mt-2 hover:underline"
          >
            Show all explore grid posts
          </button>
        </div>
      ) : (
        /* Bento Grid Style layout */
        <div 
          id="explore-grid" 
          className="grid grid-cols-3 gap-1 md:gap-7/1"
        >
          {filteredPosts.map((post, idx) => {
            // Instagram frequently alternates double-height cards. Let's replicate this visually.
            // Items are either standard cols or tall cards
            const isTallCard = idx === 2 || idx === 7;

            return (
              <div
                key={post.id}
                onClick={() => onSelectPost(post)}
                className={`group relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 cursor-pointer rounded-xs aspect-square hover:brightness-105 transition duration-200 ${
                  isTallCard ? 'row-span-2 h-full aspect-auto md:max-h-[580px]' : ''
                }`}
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />

                {/* Multiple slides indicator */}
                {post.id.includes('sarah') && (
                  <div className="absolute top-2.5 right-2.5 text-white z-10 drop-shadow">
                    <Layers className="w-4 h-4" />
                  </div>
                )}

                {/* Hover stats overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-6 text-white text-sm md:text-base font-bold z-10">
                  <span className="flex items-center gap-1.5 hover:scale-105 transition">
                    <Heart className="w-5 h-5 fill-current" />
                    {post.likesCount >= 1000 ? `${(post.likesCount / 1000).toFixed(1)}k` : post.likesCount}
                  </span>
                  <span className="flex items-center gap-1.5 hover:scale-105 transition">
                    <MessageCircle className="w-5 h-5 fill-current" />
                    {post.comments?.length || 0}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
