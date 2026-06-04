"use client";

import { useState, useEffect } from "react";
import { isAuthenticated, signIn, signOut, MOCK_USER } from "@/lib/auth";

export function useAuth() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAuthenticated(isAuthenticated());
    setLoading(false);
  }, []);

  function login(email: string, password: string): boolean {
    if (email && password) {
      signIn();
      setAuthenticated(true);
      return true;
    }
    return false;
  }

  function logout() {
    signOut();
    setAuthenticated(false);
  }

  return { authenticated, loading, user: MOCK_USER, login, logout };
}
