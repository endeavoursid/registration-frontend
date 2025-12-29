import { useEffect, useState, useCallback } from 'react';
import { fetchMe, logout } from '../auth/session';

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const me = await fetchMe();
      setUser(me.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const signOut = async () => {
    await logout();
    setUser(null);
  };

  return { user, loading, refresh, signOut };
}
