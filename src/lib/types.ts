export type User = {
  id: string;
  name: string;
  age: number;
  bio: string;
  profilePicture: string;
  interests: string[];
  compatibilityScore?: number;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
};

export type Chat = {
  id: string;
  users: [User, User];
  messages: Message[];
};
