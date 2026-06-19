import React, { useState, useEffect } from 'react';
import { 
  CURRENT_USER, MOCK_USERS, INITIAL_POSTS, INITIAL_STORIES, 
  INITIAL_CHATS, INITIAL_NOTIFICATIONS, getUser 
} from './data';
import { Post, Story, ChatThread, NotificationItem, User, Comment } from './types';

// Components
import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';
import CreateModal from './components/CreateModal';
import SearchDrawer from './components/SearchDrawer';
import NotificationsDrawer from './components/NotificationsDrawer';
import StoryViewer from './components/StoryViewer';
import DirectMessageView from './components/DirectMessageView';
import ProfileView from './components/ProfileView';
import ExploreGrid from './components/ExploreGrid';
import ReelsView from './components/ReelsView';
import PostDetailModal from './components/PostDetailModal';
import LikesModal from './components/LikesModal';

// Icons for home-page suggestions
import { ChevronRight, Heart, Sparkles, MessageCircle, AlertCircle } from 'lucide-react';

export default function App() {
  // Appearance
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Master State
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [chats, setChats] = useState<ChatThread[]>(INITIAL_CHATS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  
  // Follow maps: key is username, value is if following
  const [followingMap, setFollowingMap] = useState<{ [username: string]: boolean }>({
    'exploresarah': true,
    'tech_rivera': true,
  });

  // Navigation and side panels Active states
  const [currentView, setView] = useState<string>('home'); // 'home', 'explore', 'reels', 'messages', 'profile'
  const [viewedUser, setViewedUser] = useState<User | null>(null); // for viewing other's profile
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Modals active targets
  const [viewingStoryUserIdx, setViewingStoryUserIdx] = useState<number | null>(null);
  const [detailedPost, setDetailedPost] = useState<Post | null>(null);
  const [likesModalPost, setLikesModalPost] = useState<Post | null>(null);

  // Sync isDarkMode to class list on wrapper
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Callback implementations
  const handleSelectUser = (username: string) => {
    // If selecting current user
    if (username === currentUser.username) {
      setViewedUser(null);
      setView('profile');
    } else {
      const selected = MOCK_USERS.find(u => u.username === username);
      if (selected) {
        setViewedUser(selected);
        setView('profile');
      }
    }
    // Collapse overlay drawers for pristine layout
    setIsSearchOpen(false);
    setIsNotificationsOpen(false);
  };

  const handleToggleFollowingUser = (username: string) => {
    setFollowingMap(prev => {
      const isCurrentlyFollowing = !!prev[username];
      const nextVal = !isCurrentlyFollowing;

      // Also create a follow notification if we just started following!
      if (nextVal) {
        const followedAccount = MOCK_USERS.find(u => u.username === username);
        if (followedAccount) {
          const newNotif: NotificationItem = {
            id: `notif_follow_${Date.now()}`,
            type: 'follow',
            user: followedAccount,
            text: 'started following you. (Simulated Mutual)',
            createdAt: 'Just now',
            isFollowedBack: true,
            isRead: false,
          };
          setNotifications(prevNotifs => [newNotif, ...prevNotifs]);
        }
      }

      return {
        ...prev,
        [username]: nextVal
      };
    });
  };

  const handlePostLike = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likesCount: isLiked ? post.likesCount + 1 : post.likesCount - 1
        };
      }
      return post;
    }));

    // If active detailed post is open, sync too
    if (detailedPost && detailedPost.id === postId) {
      setDetailedPost(prev => {
        if (!prev) return null;
        const isLiked = !prev.isLiked;
        return {
          ...prev,
          isLiked,
          likesCount: isLiked ? prev.likesCount + 1 : prev.likesCount - 1
        };
      });
    }
  };

  const handlePostSave = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const isSaved = !post.isSaved;
        return { ...post, isSaved };
      }
      return post;
    }));

    // detailed post sync
    if (detailedPost && detailedPost.id === postId) {
      setDetailedPost(prev => {
        if (!prev) return null;
        return { ...prev, isSaved: !prev.isSaved };
      });
    }
  };

  const handleAddComment = (postId: string, text: string) => {
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      username: currentUser.username,
      text: text,
      createdAt: 'Just now',
      likes: 0,
      avatarUrl: currentUser.avatarUrl
    };

    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));

    // detailed post sync
    if (detailedPost && detailedPost.id === postId) {
      setDetailedPost(prev => {
        if (!prev) return null;
        return {
          ...prev,
          comments: [...prev.comments, newComment]
        };
      });
    }
  };

  const handlePostCreate = (newPostData: { imageUrl: string; caption: string; location?: string }) => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      user: currentUser,
      imageUrl: newPostData.imageUrl,
      caption: newPostData.caption,
      likesCount: 0,
      location: newPostData.location,
      createdAt: 'Just now',
      isLiked: false,
      isSaved: false,
      comments: [],
      likesList: [],
    };

    setPosts(prev => [newPost, ...prev]);
    
    // Increment postCount
    setCurrentUser(prev => ({
      ...prev,
      postsCount: prev.postsCount + 1
    }));
  };

  const handleSendMessage = (threadId: string, text: string, type: 'text' | 'image' | 'heart' = 'text') => {
    const newMsg = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      text: text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: type,
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === threadId) {
        return {
          ...chat,
          messages: [...chat.messages, newMsg],
          unreadCount: 0,
        };
      }
      return chat;
    }));
  };

  // Smart Context-Reply Simulation for direct chats
  const handleTriggerSimulatedReply = (threadId: string) => {
    const chat = chats.find(c => c.id === threadId);
    if (!chat) return;

    const repliesList = [
      "No way! That's brilliant! 💡 We should definitely hop on a clean visual project call this weekend.",
      "Haha sweet feedback Liam! I'll update my booklet design layout with matching alignments.",
      "Indeed! I'm sharing limited fine prints next week. Adding you to the early queue. 🗺️🍷",
      "Yes, sounds super interesting. Tell me more!",
      "❤️",
      "I absolutely love that color grid contrast. Ratios never lie 📐",
    ];

    const pickReply = repliesList[Math.floor(Math.random() * repliesList.length)];

    const responseMsg = {
      id: `sim_msg_${Date.now()}`,
      senderId: chat.participant.id,
      text: pickReply,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: pickReply === '❤️' ? ('heart' as const) : ('text' as const),
    };

    setChats(prev => prev.map(c => {
      if (c.id === threadId) {
        return {
          ...c,
          messages: [...c.messages, responseMsg],
        };
      }
      return c;
    }));
  };

  const handleUpdateBio = (newBio: string, newWebsite: string, newFullName: string) => {
    setCurrentUser(prev => ({
      ...prev,
      bio: newBio,
      website: newWebsite,
      fullName: newFullName
    }));
  };

  return (
    <div id="instagram-applet-shell" className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      
      {/* Responsive unified navigation drawer wrappers */}
      <Sidebar 
        currentView={currentView}
        setView={(view) => {
          // Deselect extra details user view when hitting main tabs
          if (view === 'profile') {
            setViewedUser(null);
          }
          setView(view);
        }}
        currentUser={currentUser}
        onOpenCreate={() => setIsCreateOpen(true)}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        unreadCount={chats.filter(c => c.unreadCount > 0).length}
        unresolvedNotifs={notifications.filter(n => !n.isRead).length}
        isSearchOpen={isSearchOpen}
        toggleSearchDrawer={() => setIsSearchOpen(!isSearchOpen)}
        isNotificationsOpen={isNotificationsOpen}
        toggleNotificationsDrawer={() => setIsNotificationsOpen(!isNotificationsOpen)}
      />

      {/* Drawer Overlay Widgets */}
      <SearchDrawer 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        posts={posts}
        users={MOCK_USERS}
        onSelectUser={handleSelectUser}
        onSelectPost={(post) => setDetailedPost(post)}
      />

      <NotificationsDrawer 
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        setNotifications={setNotifications}
        onSelectUser={handleSelectUser}
        onSelectPost={(post) => setDetailedPost(post)}
        onToggleFollowingUser={handleToggleFollowingUser}
      />

      {/* Main viewport area layout */}
      <main 
        id="applet-main-stage"
        className={`md:pl-[72px] transition-all duration-300 pt-14 md:pt-0 ${
          isSearchOpen || isNotificationsOpen ? 'lg:pl-[468px]' : 'lg:pl-60 xl:pl-[244px]'
        }`}
      >
        <div className="py-4 md:py-8 max-w-[935px] mx-auto min-h-screen">
          
          {/* HOME VIEW: Core active feed & stories */}
          {currentView === 'home' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 md:px-0">
              
              {/* Left Column: feeds and stories circles */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                
                {/* Stories Horizontal Tray */}
                <div 
                  id="stories-carousel-tray" 
                  className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex gap-4 overflow-x-auto scrollbar-none scroll-smooth select-none"
                >
                  {/* Current User Story bubble add */}
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <div className="relative w-15 h-15 rounded-full overflow-hidden p-[2px] border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:opacity-95 bg-white dark:bg-zinc-900">
                      <img 
                        src={currentUser.avatarUrl} 
                        alt="add story avatar" 
                        className="w-full h-full object-cover rounded-full"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-[10px] text-zinc-500 font-medium truncate max-w-[62px]">Your story</span>
                  </div>

                  {/* Others stories */}
                  {stories.map((story, idx) => {
                    return (
                      <button
                        key={story.id}
                        onClick={() => {
                          setViewingStoryUserIdx(idx);
                          // mark as read
                          setStories(prev => prev.map((s, sidx) => sidx === idx ? { ...s, isAllRead: true } : s));
                        }}
                        className="flex flex-col items-center gap-1.5 shrink-0 text-center cursor-pointer focus:outline-none"
                      >
                        <div className={`w-15 h-15 rounded-full p-[2.5px] ${
                          story.isAllRead
                            ? 'bg-zinc-300 dark:bg-zinc-700'
                            : 'bg-gradient-to-tr from-yellow-500 via-red-500 to-pink-500'
                        }`}>
                          <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 p-[2px]">
                            <img 
                              src={story.user.avatarUrl} 
                              alt="story avatar" 
                              className="w-full h-full object-cover rounded-full"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                        <span className="text-[10px] text-zinc-90 w-15 truncate text-zinc-700 dark:text-zinc-300">
                          {story.user.username}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Posts Feed */}
                <div id="posts-feed-flow" className="flex flex-col">
                  {posts.map((post) => (
                    <PostCard 
                      key={post.id}
                      post={post}
                      currentUser={currentUser}
                      onSelectUser={handleSelectUser}
                      onPostLike={handlePostLike}
                      onPostSave={handlePostSave}
                      onAddComment={handleAddComment}
                      onOpenLikesModal={(p) => setLikesModalPost(p)}
                    />
                  ))}
                </div>
              </div>

              {/* Right Column Column: Suggestions panel & footer */}
              <div className="hidden lg:block lg:col-span-4 pl-4 select-none">
                
                {/* User quick status Card */}
                <div className="flex items-center justify-between mb-4 mt-2">
                  <div className="flex items-center gap-3">
                    <img 
                      src={currentUser.avatarUrl} 
                      alt={currentUser.username} 
                      onClick={() => setView('profile')}
                      className="w-11 h-11 rounded-full object-cover cursor-pointer border border-zinc-200 dark:border-zinc-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left">
                      <p 
                        onClick={() => setView('profile')}
                        className="text-xs font-bold text-zinc-900 dark:text-zinc-50 hover:underline cursor-pointer"
                      >
                        {currentUser.username}
                      </p>
                      <p className="text-[10px] text-zinc-400 font-medium leading-none mt-0.5">{currentUser.fullName}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setView('profile')}
                    className="text-[10px] font-bold text-sky-500 hover:text-sky-700 hover:underline transition"
                  >
                    Switch
                  </button>
                </div>

                {/* Suggestions List header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-zinc-400">Suggestions for you</span>
                  <button 
                    onClick={() => setView('explore')}
                    className="text-[10px] font-bold hover:text-zinc-500 transition text-zinc-300 dark:text-zinc-600"
                  >
                    See All
                  </button>
                </div>

                {/* Suggested Accounts Loop */}
                <div id="sidebar-suggestions-list" className="flex flex-col gap-3.5 mb-6 text-left">
                  {MOCK_USERS.slice(2, 5).map((user) => {
                    const isFollowing = !!followingMap[user.username];
                    return (
                      <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img 
                            src={user.avatarUrl} 
                            alt={user.username} 
                            onClick={() => handleSelectUser(user.username)}
                            className="w-9 h-9 rounded-full object-cover cursor-pointer border border-zinc-150"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p 
                              onClick={() => handleSelectUser(user.username)}
                              className="text-xs font-bold text-zinc-950 dark:text-zinc-50 hover:underline cursor-pointer flex items-center gap-0.5"
                            >
                              {user.username}
                              {user.isVerified && (
                                <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white">✓</span>
                              )}
                            </p>
                            <p className="text-[9px] text-zinc-400 leading-none mt-0.5">Popular suggestion</p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleFollowingUser(user.username)}
                          className={`text-[10px] font-bold transition ${
                            isFollowing 
                              ? 'text-zinc-500 hover:text-zinc-700' 
                              : 'text-sky-500 hover:text-sky-750'
                          }`}
                        >
                          {isFollowing ? 'Following' : 'Follow'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Footnotes */}
                <footer className="text-left text-[10px] text-zinc-400 dark:text-zinc-600 space-y-3 leading-relaxed">
                  <p className="flex flex-wrap gap-2 gap-y-0.5">
                    <span className="hover:underline cursor-pointer">About</span> • 
                    <span className="hover:underline cursor-pointer">Help</span> • 
                    <span className="hover:underline cursor-pointer">Press</span> • 
                    <span className="hover:underline cursor-pointer">API</span> • 
                    <span className="hover:underline cursor-pointer">Jobs</span> • 
                    <span className="hover:underline cursor-pointer">Privacy</span> • 
                    <span className="hover:underline cursor-pointer">Terms</span> • 
                    <span className="hover:underline cursor-pointer">Locations</span> • 
                    <span className="hover:underline cursor-pointer">Language</span>
                  </p>
                  <p className="uppercase tracking-wide">© 2026 INSTAGRAM CLONE BY GOOGLE AI STUDIO</p>
                </footer>
              </div>
            </div>
          )}

          {/* EXPLORE VIEW: Interactive bento photo gallery */}
          {currentView === 'explore' && (
            <ExploreGrid 
              posts={posts}
              onSelectPost={(post) => setDetailedPost(post)}
            />
          )}

          {/* REELS VIEW: Video style scrolling list */}
          {currentView === 'reels' && (
            <ReelsView 
              posts={posts}
              currentUser={currentUser}
              onSelectUser={handleSelectUser}
              onPostLike={handlePostLike}
              onAddComment={handleAddComment}
            />
          )}

          {/* MESSAGES VIEW: Direct queues & conversations */}
          {currentView === 'messages' && (
            <DirectMessageView 
              threads={chats}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              onSelectUser={handleSelectUser}
              isDarkMode={isDarkMode}
              onTriggerSimulatedReply={handleTriggerSimulatedReply}
            />
          )}

          {/* PROFILE VIEW: Core stats grid saved maps */}
          {currentView === 'profile' && (
            <ProfileView 
              user={viewedUser || currentUser}
              posts={posts}
              currentUser={currentUser}
              onPostSelect={(post) => setDetailedPost(post)}
              onUpdateBio={handleUpdateBio}
              onToggleFollowingUser={handleToggleFollowingUser}
              isFollowing={viewedUser ? !!followingMap[viewedUser.username] : false}
            />
          )}

        </div>
      </main>

      {/* Global Interactive Overlays (Modals / Timelines) */}
      <CreateModal 
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        currentUser={currentUser}
        onPostCreate={handlePostCreate}
      />

      {viewingStoryUserIdx !== null && (
        <StoryViewer 
          stories={stories}
          initialUserIndex={viewingStoryUserIdx}
          onClose={() => setViewingStoryUserIdx(null)}
          onSendMessageToUser={(user, text) => {
            // Append reply message right to direct chat thread
            const chatIdx = chats.findIndex(c => c.participant.username === user.username);
            if (chatIdx !== -1) {
              const thread = chats[chatIdx];
              const newMsg = {
                id: `msg_${Date.now()}`,
                senderId: currentUser.id,
                text: text,
                createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type: 'text' as const,
              };
              setChats(prev => prev.map(c => c.id === thread.id ? { ...c, messages: [...c.messages, newMsg] } : c));
            }
          }}
        />
      )}

      {detailedPost && (
        <PostDetailModal 
          post={detailedPost}
          isOpen={true}
          onClose={() => setDetailedPost(null)}
          currentUser={currentUser}
          onPostLike={handlePostLike}
          onPostSave={handlePostSave}
          onAddComment={handleAddComment}
          onSelectUser={handleSelectUser}
        />
      )}

      {likesModalPost && (
        <LikesModal 
          post={likesModalPost}
          isOpen={true}
          onClose={() => setLikesModalPost(null)}
          onSelectUser={handleSelectUser}
          onToggleFollowingUser={handleToggleFollowingUser}
          mockUsers={MOCK_USERS}
          isUserFollowingMap={followingMap}
        />
      )}

    </div>
  );
}

/*
================================================================================
INSTAGRAM WEB CLONE REPLICATION CHECKLIST:
================================================================================
[✓] Core Layout & Theme Options:
    - Left sidebar navigation (Desktop: full text / collapses to icons when drawers are active)
    - Mobile bottom bar navigation (Home, Search, Create, Reels, Profile)
    - Mobile top header bar with direct messages and heart badges
    - Quick Dark/Light Mode appearance toggle with custom persistent LocalStorage sync

[✓] Immersive Interactive Stories Carousel Tray:
    - User story bubble rings styled with custom conic-like red-orange gradients
    - Full screen Story Viewer modal containing progressive linear indicators (5s per slide)
    - Story progression play/pause holds, left/right tapping, and direct reply inputs
    - Integrated sending form: replies sent in story viewer instantly appear in direct chats!

[✓] Rich Multi-Media Posts Feed:
    - Fully styled Post Cards (User details, verification flags, location tags, action button bays)
    - double-tap post image: spawns large red heart scaling animation & likes count increase
    - Custom comments layout showing most recent commentators, with "View all" toggle accordion
    - Interactive emoji trays: click smiley face to access easy react emojis (❤️, 🔥, 😂, etc.)
    - Direct Share button triggers link copies with slick absolute "toast" notifications

[✓] Discover Explore Layout:
    - Modern dynamic grids featuring alternative large tall cards (Reels styling layout)
    - Live discover categorization tags (All, Design, Travel, Coding, Culinary, Aesthetics)
    - Image overlays on hover: displays real likes and comments count

[✓] Dynamic Cinema Reels Simulator:
    - Vertical screen scrolling simulation (Next / Prev swift selectors)
    - Background sound controllers with play sound visual animations
    - Detailed soundtrack subtitles, follow tags, and vertical interactive icons

[✓] Direct Messenger Studio Chat View:
    - Left-pane lists active threads with unread counts and green online presence dots
    - Fully responsive: transitions cleanly between threads lists and active chats on mobile
    - Dual input methods: type text messages, send pulsing Hearts, or click ImageIcon presets
    - AI-Simulated Responders: triggers native typing progress indicator ("...typing") for 1.2s, 
      followed by realistic personality-packed replies matching the conversation!

[✓] User Profile View:
    - Comprehensive statistics counter: Posts count, Followers count, Following count
    - Responsive editable forms: Update display name, descriptive bio, and websites instantly
    - Layout tabs: POSTS grid (clicking opens detail modals), SAVED bookmarked posts, and TAGGED mentions

[✓] Dynamic Modal Popups:
    - Post Detail Modal: clicking any grid post opens double-column view (image + full scrolling reviews)
    - Likes List Modal: lists users who liked, featuring live follow toggle shortcuts
    - Create Post Modal: input custom picture URLs or choose stunning preset Unsplash illustration cards,
      type custom location coordinates, apply captions, and post instantly to the feed first!
================================================================================
*/
