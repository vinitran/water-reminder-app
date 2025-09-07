import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Reminder {
  id: string;
  time: string;
  enabled: boolean;
  label: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: string;
  category: 'skin' | 'theme' | 'sound';
  image: string;
  purchased: boolean;
}

export interface UserProfile {
  name: string;
  weight: number;
  dailyGoal: number;
  isPremium: boolean;
}

interface WaterStore {
  // Water tracking
  dailyIntake: number;
  dailyGoal: number;
  
  // User profile
  profile: UserProfile;
  
  // Reminders
  reminders: Reminder[];
  
  // Shop
  shopItems: ShopItem[];
  
  // Actions
  addWater: (amount: number) => void;
  resetDaily: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  toggleReminder: (id: string) => void;
  addReminder: (reminder: Omit<Reminder, 'id'>) => void;
  purchaseItem: (id: string) => void;
  loadData: () => Promise<void>;
  saveData: () => Promise<void>;
}

export const useWaterStore = create<WaterStore>((set, get) => ({
  dailyIntake: 0,
  dailyGoal: 2000,
  
  profile: {
    name: 'Người dùng',
    weight: 60,
    dailyGoal: 2000,
    isPremium: false,
  },
  
  reminders: [
    { id: '1', time: '09:00', enabled: true, label: 'Sáng' },
    { id: '2', time: '11:00', enabled: true, label: 'Trước trưa' },
    { id: '3', time: '14:00', enabled: true, label: 'Sau trưa' },
    { id: '4', time: '16:00', enabled: true, label: 'Chiều' },
    { id: '5', time: '18:00', enabled: false, label: 'Tối' },
  ],
  
  shopItems: [
    {
      id: '1',
      name: 'Ly Starbucks',
      price: '29.000đ',
      category: 'skin',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=200&fit=crop',
      purchased: false,
    },
    {
      id: '2',
      name: 'Ly Anime Kawaii',
      price: '39.000đ',
      category: 'skin',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop',
      purchased: false,
    },
    {
      id: '3',
      name: 'Theme Pastel',
      price: '19.000đ',
      category: 'theme',
      image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=200&h=200&fit=crop',
      purchased: false,
    },
    {
      id: '4',
      name: 'Theme Dark Mode',
      price: '19.000đ',
      category: 'theme',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=200&fit=crop',
      purchased: false,
    },
    {
      id: '5',
      name: 'Âm thanh suối',
      price: '15.000đ',
      category: 'sound',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
      purchased: false,
    },
    {
      id: '6',
      name: 'Giọng động viên',
      price: '25.000đ',
      category: 'sound',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop',
      purchased: false,
    },
  ],
  
  addWater: (amount: number) => {
    set((state) => ({
      dailyIntake: Math.min(state.dailyIntake + amount, state.dailyGoal * 1.5)
    }));
    get().saveData();
  },
  
  resetDaily: () => {
    set({ dailyIntake: 0 });
    get().saveData();
  },
  
  updateProfile: (newProfile: Partial<UserProfile>) => {
    set((state) => ({
      profile: { ...state.profile, ...newProfile },
      dailyGoal: newProfile.dailyGoal || state.dailyGoal,
    }));
    get().saveData();
  },
  
  toggleReminder: (id: string) => {
    set((state) => ({
      reminders: state.reminders.map(reminder =>
        reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
      )
    }));
    get().saveData();
  },
  
  addReminder: (newReminder: Omit<Reminder, 'id'>) => {
    const id = Date.now().toString();
    set((state) => ({
      reminders: [...state.reminders, { ...newReminder, id }]
    }));
    get().saveData();
  },
  
  purchaseItem: (id: string) => {
    set((state) => ({
      shopItems: state.shopItems.map(item =>
        item.id === id ? { ...item, purchased: true } : item
      )
    }));
    get().saveData();
  },
  
  loadData: async () => {
    try {
      const data = await AsyncStorage.getItem('waterAppData');
      if (data) {
        const parsed = JSON.parse(data);
        set(parsed);
      }
    } catch (error) {
      console.log('Error loading data:', error);
    }
  },
  
  saveData: async () => {
    try {
      const state = get();
      await AsyncStorage.setItem('waterAppData', JSON.stringify({
        dailyIntake: state.dailyIntake,
        dailyGoal: state.dailyGoal,
        profile: state.profile,
        reminders: state.reminders,
        shopItems: state.shopItems,
      }));
    } catch (error) {
      console.log('Error saving data:', error);
    }
  },
}));