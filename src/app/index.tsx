import { useAuth } from '@/features/auth/context/AuthContext';
import LoginScreen from '@/features/auth/screens/LoginScreen';
import ClassroomScreen from '@/features/classroom/screens/ClassroomScreen';

export default function IndexRoute() {
  const { session, signInLocally, signOutLocally } = useAuth();

  if (session) {
    return <ClassroomScreen session={session} onLogout={signOutLocally} />;
  }

  return <LoginScreen onLocalSignIn={signInLocally} />;
}
