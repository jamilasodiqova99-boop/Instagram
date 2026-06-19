import React from 'react';
import { 
  Home, Search, Compass, Film, Send, Heart, PlusSquare, Menu, Globe, 
  Settings, Bookmark, Sun, Moon, Sparkles, MessageCircle
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
  currentUser: User;
  onOpenCreate: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  unreadCount?: number;
  unresolvedNotifs?: number;
  isSearchOpen: boolean;
  toggleSearchDrawer: () => void;
  isNotificationsOpen: boolean;
  toggleNotificationsDrawer: () => void;
}

export default function Sidebar({
  currentView,
  setView,
  currentUser,
  onOpenCreate,
  isDarkMode,
  toggleDarkMode,
  unreadCount = 1,
  unresolvedNotifs = 2,
  isSearchOpen,
  toggleSearchDrawer,
  isNotificationsOpen,
  toggleNotificationsDrawer,
}: SidebarProps) {
  
  const handleViewClick = (view: string) => {
    // Deselect drawers if moving to non-drawer screens
    if (view !== 'search') {
      if (isSearchOpen) toggleSearchDrawer();
    }
    if (view !== 'notifications') {
      if (isNotificationsOpen) toggleNotificationsDrawer();
    }
    
    if (view === 'search') {
      toggleSearchDrawer();
      if (isNotificationsOpen) toggleNotificationsDrawer();
    } else if (view === 'notifications') {
      toggleNotificationsDrawer();
      if (isSearchOpen) toggleSearchDrawer();
    } else {
      setView(view);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search, action: 'drawer' },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'reels', label: 'Reels', icon: Film },
    { id: 'messages', label: 'Messages', icon: Send, badge: unreadCount },
    { id: 'notifications', label: 'Notifications', icon: Heart, badge: unresolvedNotifs, action: 'drawer' },
    { id: 'create', label: 'Create', icon: PlusSquare, clickAction: onOpenCreate },
    { id: 'profile', label: 'Profile', icon: 'profile' },
  ];

  // For responsive drawer look on desktop, we shrink the sidebar text if search or notifs are open!
  const isDrawerOpen = isSearchOpen || isNotificationsOpen;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        id="desktop-sidebar"
        className={`fixed top-0 left-0 h-screen z-40 bg-zinc-50 dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex-col justify-between py-6 px-3 transition-all duration-300 hidden md:flex ${
          isDrawerOpen ? 'w-[72px]' : 'w-60 lg:w-[244px]'
        }`}
      >
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div 
            onClick={() => handleViewClick('home')}
            className={`cursor-pointer px-3 h-14 flex items-center transition-all duration-300 ${
              isDrawerOpen ? 'justify-center' : 'justify-start'
            }`}
          >
            {isDrawerOpen ? (
              <span className="font-serif text-xl font-bold tracking-tight bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">iG</span>
            ) : (
              <span className="font-serif text-2xl font-bold tracking-tight bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent select-none">
                Instagram
              </span>
            )}
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = typeof item.icon === 'function' ? item.icon : null;
              const isSelected = (!isDrawerOpen && currentView === item.id) ||
                (item.id === 'search' && isSearchOpen) ||
                (item.id === 'notifications' && isNotificationsOpen);

              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => {
                    if (item.clickAction) {
                      item.clickAction();
                    } else {
                      handleViewClick(item.id);
                    }
                  }}
                  className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group text-left hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 ${
                    isSelected 
                      ? 'text-zinc-950 dark:text-zinc-50 font-bold' 
                      : 'text-zinc-700 dark:text-zinc-300 font-medium'
                  } ${isDrawerOpen ? 'justify-center' : 'justify-start'}`}
                >
                  <div className="relative flex items-center justify-center">
                    {Icon ? (
                      <Icon 
                        className={`w-6 h-6 stroke-[2px] transition-transform duration-200 group-hover:scale-105 ${
                          isSelected ? 'fill-current' : ''
                        }`} 
                      />
                    ) : (
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-zinc-300 dark:border-zinc-700">
                        <img 
                          src={currentUser.avatarUrl} 
                          alt="profile logo" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    {/* Badge */}
                    {item.badge && item.badge > 0 ? (
                      <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white rounded-full text-[10px] px-1.5 py-0.5 font-bold animate-pulse">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>

                  {!isDrawerOpen && (
                    <span className="text-sm select-none truncate">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* More Actions Options */}
        <div className="flex flex-col gap-1">
          {/* Quick Dark Mode Toggle */}
          <button
            id="toggle-dark-mode"
            onClick={toggleDarkMode}
            className={`flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 font-medium  ${
              isDrawerOpen ? 'justify-center' : 'justify-start'
            }`}
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6 text-amber-500" />
            ) : (
              <Moon className="w-6 h-6 text-zinc-600" />
            )}
            {!isDrawerOpen && <span className="text-sm select-none">Appearance</span>}
          </button>

          {/* Quick Settings simulation */}
          <button
            id="sidebar-settings"
            onClick={() => setView('profile')}
            className={`flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 font-medium ${
              isDrawerOpen ? 'justify-center' : 'justify-start'
            }`}
          >
            <Settings className="w-6 h-6" />
            {!isDrawerOpen && <span className="text-sm select-none">Settings</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Top Header (only on mobile) */}
      <header 
        id="mobile-header"
        className="fixed top-0 left-0 w-full h-14 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-4 flex items-center justify-between z-30 md:hidden"
      >
        <span 
          onClick={() => handleViewClick('home')}
          className="font-serif text-xl font-bold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent cursor-pointer"
        >
          Instagram
        </span>
        <div className="flex items-center gap-4">
          {/* Quick Notifications Button */}
          <button
            id="mobile-notif-btn"
            onClick={() => handleViewClick('notifications')}
            className="relative p-1 text-zinc-950 dark:text-zinc-50"
          >
            <Heart className={`w-6 h-6 ${isNotificationsOpen ? 'fill-rose-500 stroke-rose-500' : ''}`} />
            {unresolvedNotifs > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
            )}
          </button>

          {/* Messages */}
          <button
            id="mobile-messages-btn"
            onClick={() => handleViewClick('messages')}
            className="p-1 text-zinc-950 dark:text-zinc-50"
          >
            <Send className={`w-6 h-6 ${currentView === 'messages' ? 'fill-current' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation (only on mobile) */}
      <nav 
        id="mobile-bottom-nav"
        className="fixed bottom-0 left-0 w-full h-12 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 px-6 flex items-center justify-between z-35 md:hidden"
      >
        <button id="mobile-nav-home" onClick={() => handleViewClick('home')} className="p-1 text-zinc-700 dark:text-zinc-300">
          <Home className={`w-6 h-6 ${currentView === 'home' && !isSearchOpen ? 'fill-current' : ''}`} />
        </button>
        <button id="mobile-nav-search" onClick={() => handleViewClick('search')} className="p-1 text-zinc-700 dark:text-zinc-300">
          <Search className={`w-6 h-6 ${isSearchOpen ? 'stroke-[3px]' : ''}`} />
        </button>
        <button id="mobile-nav-create" onClick={onOpenCreate} className="p-1 text-zinc-700 dark:text-zinc-300">
          <PlusSquare className="w-6 h-6" />
        </button>
        <button id="mobile-nav-reels" onClick={() => handleViewClick('reels')} className="p-1 text-zinc-700 dark:text-zinc-300">
          <Film className={`w-6 h-6 ${currentView === 'reels' ? 'fill-current' : ''}`} />
        </button>
        <button id="mobile-nav-profile" onClick={() => handleViewClick('profile')} className="p-1">
          <div className={`w-[26px] h-[26px] rounded-full overflow-hidden border ${
            currentView === 'profile' ? 'border-zinc-950 dark:border-zinc-50' : 'border-transparent'
          }`}>
            <img 
              src={currentUser.avatarUrl} 
              alt="mobile avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </button>
      </nav>
    </>
  );
}
