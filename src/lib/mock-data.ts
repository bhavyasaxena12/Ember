import type { User, Chat } from '@/lib/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex',
    age: 28,
    bio: 'Lover of dogs, hiking, and mystery novels. Looking for someone to join my adventures.',
    profilePicture: 'https://placehold.co/400x400.png',
    interests: ['Hiking', 'Dogs', 'Reading', 'Coffee'],
    compatibilityScore: 92,
  },
  {
    id: '2',
    name: 'Brenda',
    age: 25,
    bio: 'Artist and foodie. My perfect date is a walk through a gallery followed by tacos.',
    profilePicture: 'https://placehold.co/400x400.png',
    interests: ['Art', 'Cooking', 'Museums', 'Tacos'],
    compatibilityScore: 85,
  },
  {
    id: '3',
    name: 'Charlie',
    age: 31,
    bio: 'Software engineer by day, musician by night. Let\'s talk about synths and startups.',
    profilePicture: 'https://placehold.co/400x400.png',
    interests: ['Music', 'Tech', 'Concerts', 'Beer'],
    compatibilityScore: 78,
  },
  {
    id: '4',
    name: 'Diana',
    age: 29,
    bio: 'Fitness enthusiast and travel addict. Just got back from Bali. Where to next?',
    profilePicture: 'https://placehold.co/400x400.png',
    interests: ['Fitness', 'Travel', 'Yoga', 'Beaches'],
    compatibilityScore: 67,
  },
];

export const currentUser: User = {
  id: 'current_user',
  name: 'Riley',
  age: 27,
  bio: 'Just trying to find my person. I love board games, cheesy movies, and my cat, "Chairman Meow".',
  profilePicture: 'https://placehold.co/100x100.png',
  interests: ['Board Games', 'Movies', 'Cats', 'Pizza'],
};

export const mockChats: Chat[] = [
  {
    id: 'chat_1',
    users: [currentUser, mockUsers[0]],
    messages: [
      { id: 'msg_1', senderId: '1', text: 'Hey! I see you love hiking. What\'s the best trail you\'ve been on recently?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), isRead: true },
      { id: 'msg_2', senderId: 'current_user', text: 'Hey Alex! Definitely the one up by the lake. The view was incredible!', timestamp: new Date(Date.now() - 1000 * 60 * 55), isRead: true },
    ],
  },
  {
    id: 'chat_2',
    users: [currentUser, mockUsers[1]],
    messages: [
      { id: 'msg_3', senderId: '2', text: 'Your bio says you\'re a foodie. What\'s your go-to dish to cook?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), isRead: true },
    ],
  },
  {
    id: 'chat_3',
    users: [currentUser, mockUsers[2]],
    messages: [
      { id: 'msg_4', senderId: 'current_user', text: 'So, a fellow musician! What do you play?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), isRead: false },
    ],
  },
];

export const quizQuestions = [
    {
        id: 'q1',
        text: 'A perfect weekend involves:',
        options: ['A quiet night in with a movie', 'A big night out with friends', 'A spontaneous outdoor adventure', 'A productive day of hobbies'],
    },
    {
        id: 'q2',
        text: 'What\'s your communication style?',
        options: ['I prefer texting and memes', 'Deep, meaningful phone calls', 'Face-to-face conversations are best', 'A mix of everything'],
    },
    {
        id: 'q3',
        text: 'What is most important in a relationship?',
        options: ['Shared sense of humor', 'Intellectual connection', 'Emotional support', 'Similar life goals'],
    },
    {
        id: 'q4',
        text: 'How do you handle conflict?',
        options: ['Address it directly and calmly', 'Need some space before I talk', 'Try to lighten the mood with humor', 'Prefer to avoid it if possible'],
    },
    {
        id: 'q5',
        text: 'Pick a dream vacation:',
        options: ['Exploring ancient ruins', 'Relaxing on a tropical beach', 'Skiing in the mountains', 'A foodie tour of a major city'],
    }
];

export const getMockChatById = (id: string) => mockChats.find(chat => chat.id === id);
