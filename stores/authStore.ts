import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

type User = { name: string; email: string };

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  login: async (user) => {
    await AsyncStorage.setItem('auth:user', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await AsyncStorage.removeItem('auth:user');
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    set({ loading: true });
    try {
      const raw = await AsyncStorage.getItem('auth:user');
      if (raw) {
        const u: User = JSON.parse(raw);
        set({ user: u, isAuthenticated: true });
      } else {
        set({ user: null, isAuthenticated: false });
      }
    } finally {
      set({ loading: false });
    }
  },
}));
