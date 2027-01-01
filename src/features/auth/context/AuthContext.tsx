import { createContext, useContext, useState, type PropsWithChildren } from 'react';

import type { LocalTestSession } from '../types';

type AuthContextValue = {
  session: LocalTestSession | null;
  signInLocally: (session: LocalTestSession) => void;
  signOutLocally: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<LocalTestSession | null>(null);

  return (
    <AuthContext.Provider
      value={{
        session,
        signInLocally: setSession,
        signOutLocally: () => setSession(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
