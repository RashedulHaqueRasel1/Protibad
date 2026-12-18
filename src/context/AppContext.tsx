"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { generateUsername } from "@/lib/mock-data";
import type { Screen, UserProfile } from "@/types/protibad.types";

interface AppContextValue {
  screen: Screen;
  goTo: (screen: Screen) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function freshProfile(): UserProfile {
  const username = generateUsername();
  return {
    username,
    dateOfBirth: "",
    avatarInitial: username.charAt(0),
    avatarColor: "#D6336C",
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [profile, setProfile] = useState<UserProfile>(() => ({
    username: "ShahoshiMeye4821",
    dateOfBirth: "",
    avatarInitial: "শ",
    avatarColor: "#D6336C",
  }));

  const goTo = useCallback((next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0 });
  }, []);

  const logout = useCallback(() => {
    // One-time account: logging out ends it and a fresh identity is generated.
    setProfile(freshProfile());
    setScreen("home");
    window.scrollTo({ top: 0 });
  }, []);

  const value = useMemo(
    () => ({ screen, goTo, profile, setProfile, logout }),
    [screen, goTo, profile, logout],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
