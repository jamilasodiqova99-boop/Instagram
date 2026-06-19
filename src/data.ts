import { User, Post, Story, ChatThread, NotificationItem } from './types';

export const CURRENT_USER: User = {
  id: 'current_user_1',
  username: 'creative_pixel',
  fullName: 'Liam Richardson',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  bio: 'Visual Artist & UI Designer | Capturing moments in high contrast. 🎨 Based in San Francisco. Say hello!',
  website: 'liamrichardson.design',
  followers: 1248,
  following: 482,
  postsCount: 3,
};

export const MOCK_USERS: User[] = [
  {
    id: 'user_exploresarah',
    username: 'exploresarah',
    fullName: 'Sarah Jenkins',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    isVerified: true,
    followers: 84300,
    following: 612,
    bio: 'Travel Photographer & Writer 🗺️ | Exploring the untouched corners of the Earth. Next stop: Patagonia.',
    website: 'sarahjenkins.photo',
    postsCount: 142,
  },
  {
    id: 'user_tech_rivera',
    username: 'tech_rivera',
    fullName: 'Alex Rivera',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    isVerified: true,
    followers: 21500,
    following: 349,
    bio: 'Tech enthusiast & Setup architect. Sharing minimal workspaces and desk gadget reviews. ⌨️🔌',
    website: 'kit.co/tech_rivera',
    postsCount: 88,
  },
  {
    id: 'user_elena_kitchen',
    username: 'elena_kitchen',
    fullName: 'Elena Rossi',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    followers: 53100,
    following: 811,
    bio: 'Pastry Chef & Food Stylist 🥐. Finding joy in slow baking and local fresh ingredients. Classes below!',
    website: 'elenarossicooking.com',
    postsCount: 201,
  },
  {
    id: 'user_neon_chromatics',
    username: 'neon_chromatics',
    fullName: 'Marcus K.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    followers: 95400,
    following: 205,
    bio: 'Cyberpunk aesthetic & Tokyo street nocturnes. 🌌 prints available worldwide.',
    website: 'neonchromatics.space',
    postsCount: 312,
  },
  {
    id: 'user_sophiarchitect',
    username: 'sophiarchitect',
    fullName: 'Sophia Vance',
    avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
    isVerified: true,
    followers: 31200,
    following: 402,
    bio: 'Architectural lines, concrete symmetry, and light study. Minimalist forms in major cities.',
    website: 'vance-arch.com',
    postsCount: 94,
  },
];

// Helper functions to get users
export const getUser = (username: string): User => {
  if (username === CURRENT_USER.username) return CURRENT_USER;
  return MOCK_USERS.find(u => u.username === username) || MOCK_USERS[0];
};

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story_exploresarah',
    user: getUser('exploresarah'),
    slides: [
      {
        id: 's_sarah_1',
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
      {
        id: 's_sarah_2',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
    ],
    isAllRead: false,
  },
  {
    id: 'story_tech_rivera',
    user: getUser('tech_rivera'),
    slides: [
      {
        id: 's_tech_1',
        url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
    ],
    isAllRead: false,
  },
  {
    id: 'story_elena_kitchen',
    user: getUser('elena_kitchen'),
    slides: [
      {
        id: 's_food_1',
        url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
      {
        id: 's_food_2',
        url: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
    ],
    isAllRead: false,
  },
  {
    id: 'story_neon_chromatics',
    user: getUser('neon_chromatics'),
    slides: [
      {
        id: 's_neon_1',
        url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
    ],
    isAllRead: false,
  },
  {
    id: 'story_sophiarchitect',
    user: getUser('sophiarchitect'),
    slides: [
      {
        id: 's_arch_1',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
        type: 'image',
      },
    ],
    isAllRead: false,
  },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_sarah_iceland',
    user: getUser('exploresarah'),
    imageUrl: 'https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&q=80&w=1080',
    caption: 'Waking up at 4 AM is totally worth it when this is your front yard view. The midnight sun in Iceland is something you have to experience at least once. 🏕️❄️ True magic!',
    likesCount: 14205,
    location: 'Vatnajökull National Park, Iceland',
    createdAt: '3 hours ago',
    isLiked: false,
    isSaved: false,
    likesList: ['tech_rivera', 'neon_chromatics', 'sophiarchitect'],
    comments: [
      {
        id: 'c_sarah_1',
        username: 'tech_rivera',
        text: 'This shot is absolutely unbelievable, Sarah! What focal length did you use?',
        createdAt: '2h ago',
        likes: 24,
      },
      {
        id: 'c_sarah_2',
        username: 'sophiarchitect',
        text: 'The framing and lines of the glacier in the background are perfect.',
        createdAt: '1h ago',
        likes: 12,
      },
    ],
  },
  {
    id: 'post_tech_setup',
    user: getUser('tech_rivera'),
    imageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&q=80&w=1080',
    caption: 'Desk upgrade complete! ⌨️💡 Custom 65% mechanical keyboard with brass plate, lubed linear switches, and retro keycaps. Makes compiling code feel like playing a musical instrument.',
    likesCount: 4210,
    location: 'Minimalist Workspace Studio',
    createdAt: '6 hours ago',
    isLiked: true,
    isSaved: true,
    likesList: ['creative_pixel', 'exploresarah'],
    comments: [
      {
        id: 'c_tech_1',
        username: 'creative_pixel',
        text: 'Clean setup! Love the keycap colorway, is it GMK Apollo?',
        createdAt: '5h ago',
        likes: 8,
      },
      {
        id: 'c_tech_2',
        username: 'tech_rivera',
        text: '@creative_pixel Yes! Good eye. It matches the desk mat perfectly.',
        createdAt: '4h ago',
        likes: 2,
      },
    ],
  },
  {
    id: 'post_elena_croissant',
    user: getUser('elena_kitchen'),
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1080',
    caption: 'The cross section of our fresh sourdough croissants. 🥐 Layer upon layer of organic grass-fed butter and continuous temperature control. Best enjoyed warm with double espresso.',
    likesCount: 894,
    location: 'Artisanal Flour Lab',
    createdAt: '1 day ago',
    isLiked: false,
    isSaved: false,
    likesList: ['exploresarah'],
    comments: [
      {
        id: 'c_elena_1',
        username: 'exploresarah',
        text: 'Omg, I can smell this photo! Saving this for when I visit SF.',
        createdAt: '12h ago',
        likes: 4,
      },
    ],
  },
  {
    id: 'post_neon_shinjuku',
    user: getUser('neon_chromatics'),
    imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1080',
    caption: 'Shinjuku rain. The streets reflect the history and neon dreams of a future we are already living in. 🌌☔ Check my bio for limited art prints.',
    likesCount: 8310,
    location: 'Shinjuku, Tokyo, Japan',
    createdAt: '2 days ago',
    isLiked: false,
    isSaved: false,
    likesList: ['tech_rivera', 'creative_pixel'],
    comments: [
      {
        id: 'c_neon_1',
        username: 'creative_pixel',
        text: 'The color grading on this is out of this world Marcus! Pure cyberpunk vibe.',
        createdAt: '1d ago',
        likes: 19,
      },
    ],
  },
  {
    id: 'post_current_1',
    user: CURRENT_USER,
    imageUrl: 'https://images.unsplash.com/photo-1541462608141-2758574e8375?auto=format&fit=crop&q=80&w=1080',
    caption: 'Working on a new brand identity system. Playing with high contrast and geometric layouts. Grid systems never lie 📐✨',
    likesCount: 142,
    location: 'Studio Loft SF',
    createdAt: '3 days ago',
    isLiked: false,
    isSaved: false,
    likesList: ['sophiarchitect', 'tech_rivera'],
    comments: [
      {
        id: 'c_curr_1',
        username: 'sophiarchitect',
        text: 'Clean alignments and grid ratios. Love the typography selection!',
        createdAt: '2d ago',
        likes: 5,
      },
    ],
  },
  {
    id: 'post_current_2',
    user: CURRENT_USER,
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=1080',
    caption: 'Shadow play. The way light cuts through glass is a constant source of UI inspiration. Keep designing, keep discovering.',
    likesCount: 198,
    location: 'Mission District',
    createdAt: '5 days ago',
    isLiked: false,
    isSaved: false,
    likesList: ['exploresarah'],
    comments: [],
  },
  {
    id: 'post_current_3',
    user: CURRENT_USER,
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1080',
    caption: 'Late night sessions. Dark UI mockups look sweet on OLED screens 📱✨ What theme are you coding in today?',
    likesCount: 224,
    location: 'Home Office SF',
    createdAt: '1 week ago',
    isLiked: true,
    isSaved: false,
    likesList: ['tech_rivera', 'neon_chromatics'],
    comments: [
      {
        id: 'c_curr_3',
        username: 'neon_chromatics',
        text: 'Dark mode is always the correct answer 🌌',
        createdAt: '1w ago',
        likes: 3,
      },
    ],
  },
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'chat_exploresarah',
    participant: getUser('exploresarah'),
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        senderId: 'user_exploresarah',
        text: "Hey Liam! I saw your recent post about geometric alignments. It looks incredible.",
        createdAt: 'Yesterday, 8:42 PM',
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'current_user_1',
        text: "Thank you so much, Sarah! That means a lot. I'm actually wrapping up the design specifications today.",
        createdAt: 'Yesterday, 8:50 PM',
        type: 'text',
      },
      {
        id: 'm3',
        senderId: 'user_exploresarah',
        text: "Let me know when the physical prints are available. I definitely need one for my studio office! By the way, are you styling any layouts for travel booklets?",
        createdAt: 'Today, 9:15 AM',
        type: 'text',
      },
    ],
  },
  {
    id: 'chat_tech_rivera',
    participant: getUser('tech_rivera'),
    unreadCount: 0,
    messages: [
      {
        id: 'm4',
        senderId: 'current_user_1',
        text: "Alex! What mechanical switch brand did you use on that keyboard?",
        createdAt: 'June 17, 4:10 PM',
        type: 'text',
      },
      {
        id: 'm5',
        senderId: 'user_tech_rivera',
        text: 'Using Gateron Oil Kings! Very deep sound and extremely smooth right out of the box, no lubing required.',
        createdAt: 'June 17, 4:15 PM',
        type: 'text',
      },
      {
        id: 'm6',
        senderId: 'current_user_1',
        text: 'Awesome, ordering a pack right now!',
        createdAt: 'June 17, 4:20 PM',
        type: 'text',
      },
    ],
  },
  {
    id: 'chat_sophiarchitect',
    participant: getUser('sophiarchitect'),
    unreadCount: 0,
    messages: [
      {
        id: 'm7',
        senderId: 'user_sophiarchitect',
        text: "Liam, would you be open to collaborating on a architectural magazine visual layout next month?",
        createdAt: 'Yesterday, 10:00 AM',
        type: 'text',
      },
      {
        id: 'm8',
        senderId: 'current_user_1',
        text: "Absolutely Sophia! I've been wanting to apply modular layouts to structural architecture for a long time. Let's hop on a call soon.",
        createdAt: 'Yesterday, 10:30 AM',
        type: 'text',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    type: 'like',
    user: getUser('exploresarah'),
    post: INITIAL_POSTS.find(p => p.id === 'post_current_2'),
    text: 'liked your photo.',
    createdAt: '4h',
    isRead: false,
  },
  {
    id: 'notif_2',
    type: 'comment',
    user: getUser('sophiarchitect'),
    post: INITIAL_POSTS.find(p => p.id === 'post_current_1'),
    text: 'commented: "Clean alignments and grid ratios..."',
    createdAt: '1d',
    isRead: false,
  },
  {
    id: 'notif_3',
    type: 'follow',
    user: getUser('neon_chromatics'),
    text: 'started following you.',
    createdAt: '2d',
    isFollowedBack: true,
    isRead: true,
  },
  {
    id: 'notif_4',
    type: 'follow',
    user: getUser('elena_kitchen'),
    text: 'started following you.',
    createdAt: '3d',
    isFollowedBack: false,
    isRead: true,
  },
];
