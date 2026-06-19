import React, { useState } from 'react';
import { 
  Grid, Bookmark, User as UserIcon, Settings, Link as LinkIcon, 
  MapPin, Check, X, ShieldAlert, Heart, MessageCircle
} from 'lucide-react';
import { User, Post } from '../types';

interface ProfileViewProps {
  user: User;
  posts: Post[];
  currentUser: User;
  onPostSelect: (post: Post) => void;
  onUpdateBio: (newBio: string, newWebsite: string, newFullName: string) => void;
  onToggleFollowingUser: (username: string) => void;
  isFollowing: boolean;
}

export default function ProfileView({
  user,
  posts,
  currentUser,
  onPostSelect,
  onUpdateBio,
  onToggleFollowingUser,
  isFollowing,
}: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'tagged'>('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bioInput, setBioInput] = useState(user.bio || '');
  const [websiteInput, setWebsiteInput] = useState(user.website || '');
  const [fullNameInput, setFullNameInput] = useState(user.fullName || '');

  const isMe = user.id === currentUser.id;

  // Filter posts based on tab
  const userPosts = posts.filter(p => p.user.username === user.username);
  const savedPosts = posts.filter(p => p.isSaved);
  
  // Simulated tagged posts: some generic content from others tagging this user
  const taggedPosts = posts.filter(p => p.caption.toLowerCase().includes(`@${user.username}`));

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBio(bioInput, websiteInput, fullNameInput);
    setIsEditModalOpen(false);
    
    // Quick success toast
    const toast = document.createElement('div');
    toast.className = "fixed bottom-24 left-1/2 -translate-x-1/2 bg-zinc-800 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-2xl z-50 animate-bounce";
    toast.textContent = "Profile updated successfully!";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  };

  const getActiveTabPosts = () => {
    if (activeTab === 'posts') return userPosts;
    if (activeTab === 'saved') return savedPosts;
    return taggedPosts;
  };

  const displayPosts = getActiveTabPosts();

  return (
    <div id="profile-view-container" className="max-w-[935px] mx-auto pb-20 px-4 md:px-0 select-none">
      
      {/* Header Info Banner section */}
      <header className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-20 py-8 border-b border-zinc-200 dark:border-zinc-800">
        
        {/* Avatar circle */}
        <div className="relative group shrink-0">
          <div className="w-24 h-24 md:w-[150px] md:h-[150px] rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800">
            <img 
              src={user.avatarUrl} 
              alt={user.username} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {isMe && (
            <div 
              onClick={() => setIsEditModalOpen(true)}
              className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-xs font-semibold"
            >
              Update Bio
            </div>
          )}
        </div>

        {/* Text descriptions column */}
        <div className="flex-1 flex flex-col gap-5 text-left w-full">
          
          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-medium text-zinc-950 dark:text-zinc-50">{user.username}</h2>
              {user.isVerified && (
                <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[9px] text-white font-bold select-none">✓</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isMe ? (
                <>
                  <button
                    id="edit-profile-btn"
                    onClick={() => {
                      setBioInput(user.bio || '');
                      setWebsiteInput(user.website || '');
                      setFullNameInput(user.fullName || '');
                      setIsEditModalOpen(true);
                    }}
                    className="px-4 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold rounded-lg text-zinc-900 dark:text-zinc-100 transition cursor-pointer"
                  >
                    Edit profile
                  </button>
                  <button 
                    id="profile-settings-btn"
                    onClick={() => setIsEditModalOpen(true)}
                    className="p-1.5 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition"
                  >
                    <Settings className="w-4.5 h-4.5" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    id={`profile-follow-btn-${user.username}`}
                    onClick={() => onToggleFollowingUser(user.username)}
                    className={`px-6 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      isFollowing 
                        ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300'
                        : 'bg-sky-500 hover:bg-sky-600 text-white'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  <button
                    id={`profile-message-btn-${user.username}`}
                    className="px-4 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold rounded-lg text-zinc-900 dark:text-zinc-100 transition"
                  >
                    Message
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Core Stats row */}
          <div className="flex gap-10 text-sm py-1 border-y border-zinc-100 dark:border-zinc-850 md:border-none">
            <span id="profile-stats-posts">
              <strong className="text-zinc-950 dark:text-zinc-50">{userPosts.length}</strong> posts
            </span>
            <span id="profile-stats-followers">
              <strong className="text-zinc-950 dark:text-zinc-50">
                {(isFollowing && !isMe ? user.followers + 1 : user.followers).toLocaleString()}
              </strong> followers
            </span>
            <span id="profile-stats-following">
              <strong className="text-zinc-950 dark:text-zinc-50">{user.following.toLocaleString()}</strong> following
            </span>
          </div>

          {/* Bio text block */}
          <div className="text-sm">
            <h1 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-0.5">{user.fullName}</h1>
            <p className="text-zinc-750 dark:text-zinc-300 leading-snug whitespace-pre-wrap">{user.bio}</p>
            {user.website && (
              <a 
                href={`https://${user.website}`} 
                target="_blank" 
                rel="noreferrer"
                className="text-sky-600 dark:text-sky-400 font-semibold flex items-center gap-1.5 mt-2 hover:underline text-xs"
              >
                <LinkIcon className="w-3.5 h-3.5 shrink-0" />
                {user.website}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Tabs Menu buttons (Grid Posts / Saved Bookmarks / Tagged) */}
      <div className="flex justify-center gap-14 border-t border-zinc-100 dark:border-zinc-800 mt-[-1px] select-none text-xs">
        <button
          id="profile-tab-posts"
          onClick={() => setActiveTab('posts')}
          className={`py-4 flex items-center gap-1.5 tracking-wider font-semibold border-t-2 uppercase ${
            activeTab === 'posts' 
              ? 'border-zinc-900 dark:border-zinc-50 text-zinc-900 dark:text-zinc-50' 
              : 'border-transparent text-zinc-400 hover:text-zinc-650'
          }`}
        >
          <Grid className="w-4 h-4" /> Posts
        </button>

        {isMe && (
          <button
            id="profile-tab-saved"
            onClick={() => setActiveTab('saved')}
            className={`py-4 flex items-center gap-1.5 tracking-wider font-semibold border-t-2 uppercase ${
              activeTab === 'saved' 
                ? 'border-zinc-900 dark:border-zinc-50 text-zinc-900 dark:text-zinc-50' 
                : 'border-transparent text-zinc-400 hover:text-zinc-650'
            }`}
          >
            <Bookmark className="w-4 h-4" /> Saved
          </button>
        )}

        <button
          id="profile-tab-tagged"
          onClick={() => setActiveTab('tagged')}
          className={`py-4 flex items-center gap-1.5 tracking-wider font-semibold border-t-2 uppercase ${
            activeTab === 'tagged' 
              ? 'border-zinc-900 dark:border-zinc-50 text-zinc-900 dark:text-zinc-50' 
              : 'border-transparent text-zinc-400 hover:text-zinc-650'
          }`}
        >
          <UserIcon className="w-4 h-4" /> Tagged
        </button>
      </div>

      {/* Display Thumbnails Container Grid */}
      {displayPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-455">
          <p className="text-sm font-semibold">No posts uploaded yet in {activeTab}</p>
        </div>
      ) : (
        <div id="profile-posts-grid" className="grid grid-cols-3 gap-1 md:gap-6 mt-1 flex-wrap">
          {displayPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onPostSelect(post)}
              className="group relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 cursor-pointer aspect-square rounded-xs border border-zinc-50 dark:border-transparent"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6 text-white font-bold text-sm md:text-base">
                <span className="flex items-center gap-1.5"><Heart className="w-5 h-5 fill-current" /> {post.likesCount}</span>
                <span className="flex items-center gap-1.5"><MessageCircle className="w-5 h-5 fill-current" /> {post.comments?.length || 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Bio Sub-Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/65 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0" onClick={() => setIsEditModalOpen(false)} />
          
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-2xl w-full max-w-[500px] z-20 flex flex-col overflow-hidden text-left font-sans">
            <div className="p-4 border-b border-zinc-150 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Edit Profile Bio</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-5 flex flex-col gap-4 text-xs select-none">
              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 font-semibold uppercase tracking-wider">Full Display Name</label>
                <input 
                  type="text" 
                  value={fullNameInput}
                  onChange={(e) => setFullNameInput(e.target.value)}
                  placeholder="Full name"
                  maxLength={50}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 text-xs focus:ring-1 focus:ring-sky-500 outline-none"
                  id="profile-edit-name-input"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 font-semibold uppercase tracking-wider">Biography Description</label>
                <textarea 
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  placeholder="Tell your story..."
                  maxLength={150}
                  rows={3}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 text-xs focus:ring-1 focus:ring-sky-500 outline-none resize-none"
                  id="profile-edit-bio-input"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-zinc-400 font-semibold uppercase tracking-wider">Website URL</label>
                <input 
                  type="text" 
                  value={websiteInput}
                  onChange={(e) => setWebsiteInput(e.target.value)}
                  placeholder="my-portfolio.com"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 text-xs focus:ring-1 focus:ring-sky-500 outline-none"
                  id="profile-edit-website-input"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3.5 mt-4 pt-4 border-t border-zinc-150 dark:border-zinc-800/60">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-805 rounded-lg text-zinc-500 dark:text-zinc-350 transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="profile-edit-save-submit"
                  className="px-4 py-2 bg-sky-500 text-white hover:bg-sky-600 rounded-lg transition font-bold"
                >
                  Save biography
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
