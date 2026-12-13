// UserContext — React version of the original login logic.
// Uses the SAME localStorage key ("elyra_user_name") the old
// script.js read to show the profile chip in the navbar.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('elyra_user')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('elyra_user', JSON.stringify(user));
    else localStorage.removeItem('elyra_user');

    // Also keep the old key so the original site (if opened alongside)
    // still sees the name.
    if (user) localStorage.setItem('elyra_user_name', user.name);
    else localStorage.removeItem('elyra_user_name');
  }, [user]);

  const signIn = useCallback((name, email) => {
    setUser({ name, email });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
