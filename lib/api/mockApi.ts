/**
 * Mock API with in-memory fake data
 * Simulates async delay to mimic real network calls
 * Can be easily swapped with real HttpClient when backend is ready
 */

// Mock data
const mockProfiles = [
  {
    id: '1',
    name: 'Sarah',
    age: 26,
    bio: 'Love hiking and coffee',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    location: 'San Francisco, CA',
  },
  {
    id: '2',
    name: 'Emily',
    age: 24,
    bio: 'Artist and bookworm',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    location: 'Los Angeles, CA',
  },
  {
    id: '3',
    name: 'Jessica',
    age: 27,
    bio: 'Fitness enthusiast',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    location: 'Seattle, WA',
  },
  {
    id: '4',
    name: 'Amanda',
    age: 25,
    bio: 'Music producer & DJ',
    image: 'https://images.unsplash.com/photo-1517841905240-ca802681edef?w=400',
    location: 'Austin, TX',
  },
];

const mockMatches = [
  {
    id: '1',
    name: 'Sarah',
    lastMessage: 'Hey! How are you?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 5), // 5 min ago
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    id: '2',
    name: 'Emily',
    lastMessage: 'That sounds amazing!',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
];

const mockMessages = {
  '1': [
    {
      id: '1',
      text: 'Hey! How are you?',
      sender: 'Sarah',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: '2',
      text: 'Doing great! How about you?',
      sender: 'me',
      timestamp: new Date(Date.now() - 1000 * 60 * 4),
    },
  ],
};

const mockUser = {
  id: 'user-1',
  name: 'John',
  email: 'john@example.com',
  age: 28,
  bio: 'Software engineer, coffee lover',
  location: 'New York, NY',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
};

// Helper to simulate network delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock API functions
export const mockApi = {
  // Auth
  async login(email: string, password: string) {
    await delay();
    // Mock validation
    if (email && password) {
      return { success: true, token: 'mock-token-' + Date.now(), user: mockUser };
    }
    return { success: false, error: 'Invalid credentials' };
  },

  async register(data: { name: string; email: string; password: string }) {
    await delay();
    if (data.name && data.email && data.password) {
      return { 
        success: true, 
        token: 'mock-token-' + Date.now(), 
        user: { ...mockUser, ...data, id: 'user-' + Date.now() } 
      };
    }
    return { success: false, error: 'Registration failed' };
  },

  // Feed
  async getProfiles() {
    await delay();
    return { profiles: mockProfiles };
  },

  // Matches
  async getMatches() {
    await delay();
    return { matches: mockMatches };
  },

  async likeProfile(profileId: string) {
    await delay();
    return { success: true, data: { profileId } };
  },

  async rejectProfile(profileId: string) {
    await delay();
    return { success: true, data: { profileId } };
  },

  // Chat
  async getMessages(matchId: string) {
    await delay();
    return { 
      messages: matchMessages[matchId as keyof typeof matchMessages] || [] 
    };
  },

  async sendMessage(matchId: string, text: string) {
    await delay();
    return { success: true, message: { id: Date.now().toString(), text, sender: 'me', timestamp: new Date() } };
  },

  // Profile
  async getProfile() {
    await delay();
    return { user: mockUser };
  },

  async updateProfile(data: Partial<typeof mockUser>) {
    await delay();
    return { success: true, user: { ...mockUser, ...data } };
  },
};

const matchMessages: Record<string, any[]> = mockMessages ;

export default mockApi;

