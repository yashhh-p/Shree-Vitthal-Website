import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let authEventReceived = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      authEventReceived = true;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    supabase.auth.getSession().then(
      ({ data: { session }, error }) => {
        if (!active) return;
        if (error) console.error("Failed to get the current Supabase session:", error);
        if (!authEventReceived) setUser(session?.user ?? null);
        setLoading(false);
      },
      (error) => {
        if (!active) return;
        console.error("Failed to get the current Supabase session:", error);
        if (!authEventReceived) setUser(null);
        setLoading(false);
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Failed to sign out from Supabase:", error);
      throw error;
    }
  }, []);

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase();
  const isAdmin = Boolean(
    user?.email && adminEmail && user.email.toLowerCase() === adminEmail
  );
  const role = user ? (isAdmin ? "admin" : "customer") : null;

  const value = useMemo(
    () => ({ user, role, loading, logout }),
    [user, role, loading, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
