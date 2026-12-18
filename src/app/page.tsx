"use client";

import { useApp } from "@/context/AppContext";
import { BottomNav } from "@/components/features/BottomNav";
import { CommentsScreen } from "@/components/features/CommentsScreen";
import { FeedScreen } from "@/components/features/FeedScreen";
import { HomeScreen } from "@/components/features/HomeScreen";
import { NotificationsScreen } from "@/components/features/NotificationsScreen";
import { PostScreen } from "@/components/features/PostScreen";
import { ProfileScreen } from "@/components/features/ProfileScreen";
import { SetupScreen } from "@/components/features/SetupScreen";

export default function Page() {
  const { screen } = useApp();

  const showNav = ["feed", "post", "profile", "notifications"].includes(
    screen,
  );

  return (
    <>
      {screen === "home" && <HomeScreen />}
      {screen === "setup" && <SetupScreen />}
      {screen === "feed" && <FeedScreen />}
      {screen === "post" && <PostScreen />}
      {screen === "profile" && <ProfileScreen />}
      {screen === "comments" && <CommentsScreen />}
      {screen === "notifications" && <NotificationsScreen />}
      {showNav && <BottomNav />}
    </>
  );
}
