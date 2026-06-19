export interface User {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  isVerified?: boolean;
  followers: number;
  following: number;
  bio?: string;
  website?: string;
  postsCount: number;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
  avatarUrl?: string;
}

export interface Post {
  id: string;
  user: User;
  imageUrl: string;
  caption: string;
  likesCount: number;
  comments: Comment[];
  createdAt: string;
  location?: string;
  isLiked?: boolean;
  isSaved?: boolean;
  likesList?: string[]; // list of usernames who liked it
}

export interface StorySlide {
  id: string;
  url: string;
  type: 'image' | 'video';
  duration?: number; // duration in ms
}

export interface Story {
  id: string;
  user: User;
  slides: StorySlide[];
  isAllRead?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
  type: 'text' | 'image' | 'heart';
}

export interface ChatThread {
  id: string;
  participant: User;
  messages: Message[];
  unreadCount: number;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: User;
  post?: Post;
  text: string;
  createdAt: string;
  isFollowedBack?: boolean;
  isRead?: boolean;
}
