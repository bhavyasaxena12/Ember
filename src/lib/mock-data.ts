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
    { id: "q1", text: "Do you enjoy spontaneous road trips?" },
    { id: "q2", text: "Is a quiet night in reading a book your kind of vibe?" },
    { id: "q3", text: "Are you a morning person?" },
    { id: "q4", text: "Do you enjoy intense political debates?" },
    { id: "q5", text: "Is trying new and exotic foods exciting for you?" },
    { id: "q6", text: "Do you believe in soulmates?" },
    { id: "q7", text: "Are you passionate about fitness and exercise?" },
    { id: "q8", text: "Do you enjoy large, loud parties?" },
    { id: "q9", text: "Is financial stability a top priority for you in a partner?" },
    { id: "q10", text: "Do you find sarcasm attractive?" },
    { id: "q11", text: "Is it important for your partner to be close with their family?" },
    { id: "q12", text: "Are you an animal lover?" },
    { id: "q13", text: "Do you enjoy watching horror movies?" },
    { id: "q14", text: "Is a messy living space a deal-breaker for you?" },
    { id: "q15", text: "Do you like to plan things out or go with the flow?" },
    { id: "q16", text: "Is being the center of attention fun for you?" },
    { id: "q17", text: "Do you enjoy deep, philosophical conversations?" },
    { id: "q18", text: "Is it important that your partner shares your taste in music?" },
    { id: "q19", text: "Are you a fan of public displays of affection?" },
    { id: "q20", text: "Do you think pineapple belongs on pizza?" },
    { id: "q21", text: "Are you an avid follower of current events?" },
    { id: "q22", text: "Is a good sense of humor more important than good looks?" },
    { id: "q23", text: "Do you enjoy DIY projects and crafting?" },
    { id: "q24", text: "Is it important for you to travel internationally?" },
    { id: "q25", text: "Are you comfortable sharing your feelings and emotions?" },
    { id: "q26", text: "Do you enjoy playing video games?" },
    { id: "q27", text: "Is having a very active social life important to you?" },
    { id: "q28", text: "Do you prefer city life over country life?" },
    { id: "q29", text: "Is it a must for your partner to be ambitious and career-driven?" },
    { id: "q30", text: "Do you enjoy attending live concerts or music festivals?" },
    { id: "q31", text: "Are you a patient person?" },
    { id: "q32", text: "Do you enjoy visiting art museums or galleries?" },
    { id: "q33", text: "Is spirituality or religion an important part of your life?" },
    { id: "q34", text: "Do you consider yourself a minimalist?" },
    { id: "q35", text: "Are you okay with a partner who has a lot of close friends of the opposite gender?" },
    { id: "q36", text: "Do you enjoy cooking for others?" },
    { id: "q37", text: "Is it important to you that your partner is environmentally conscious?" },
    { id: "q38", text: "Are you a fan of reality TV shows?" },
    { id: "q39", text: "Do you believe in second chances in relationships?" },
    { id: "q40", text: "Are you an adventurous person in the bedroom?" },
    { id: "q41", text: "Is it important for a couple to have shared hobbies?" },
    { id: "q42", text: "Are you a competitive person?" },
    { id: "q43", text: "Do you enjoy spending a lot of time outdoors?" },
    { id: "q44", text: "Is it okay for couples to have secrets from each other?" },
    { id: "q45", text: "Are you a fan of classic literature?" },
    { id: "q46", text: "Do you think it's important to keep up with the latest fashion trends?" },
    { id: "q47", text: "Are you a night owl?" },
    { id: "q48", text: "Do you hold grudges?" },
    { id: "q49", text: "Is it important that your partner is also your best friend?" },
    { id: "q50", text: "Do you believe love can conquer all obstacles?" }
];


export const getMockChatById = (id: string) => mockChats.find(chat => chat.id === id);
