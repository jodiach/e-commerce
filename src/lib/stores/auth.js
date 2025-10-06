import { writable } from 'svelte/store';

function createAuth() {
  const { subscribe, set, update } = writable({
    user: null,
    isAuthenticated: false,
    isAdmin: false
  });

  return {
    subscribe,
    login: (user) => {
      set({
        user,
        isAuthenticated: true,
        isAdmin: user.role === 'admin'
      });
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout: () => {
      set({
        user: null,
        isAuthenticated: false,
        isAdmin: false
      });
      localStorage.removeItem('user');
    },
    checkAuth: () => {
      const stored = localStorage.getItem('user');
      if (stored) {
        const user = JSON.parse(stored);
        set({
          user,
          isAuthenticated: true,
          isAdmin: user.role === 'admin'
        });
      }
    }
  };
}

export const auth = createAuth();