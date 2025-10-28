import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

type AuthContextType = {
  user: string | null;
  isLoaded: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
};

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        // En web, usar localStorage como fallback
        const isWeb = typeof window !== 'undefined';
        let storedUser = null;
        
        if (isWeb) {
          storedUser = localStorage.getItem('user');
        } else {
          storedUser = await AsyncStorage.getItem('user');
        }
        
        if (storedUser) setUser(storedUser);
      } catch (error) {
        console.warn('Error loading user:', error);
        // En caso de error, continuar sin usuario
      } finally {
        setIsLoaded(true);
      }
    };
    loadUser();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const isWeb = typeof window !== 'undefined';
      if (isWeb) {
        localStorage.setItem('user', username);
      } else {
        await AsyncStorage.setItem('user', username);
      }
      setUser(username);
    } catch (error) {
      console.warn('Error saving user:', error);
    }
  };

  const register = async (username: string, password: string) => {
    try {
      const isWeb = typeof window !== 'undefined';
      if (isWeb) {
        localStorage.setItem('user', username);
      } else {
        await AsyncStorage.setItem('user', username);
      }
      setUser(username);
    } catch (error) {
      console.warn('Error saving user:', error);
    }
  };

  const logout = async () => {
    try {
      const isWeb = typeof window !== 'undefined';
      if (isWeb) {
        localStorage.removeItem('user');
      } else {
        await AsyncStorage.removeItem('user');
      }
      setUser(null);
    } catch (error) {
      console.warn('Error removing user:', error);
    }
  };

  return {
    user,
    isLoaded,
    isAuthenticated: !!user,
    login,
    logout,
    register,
  };
}
