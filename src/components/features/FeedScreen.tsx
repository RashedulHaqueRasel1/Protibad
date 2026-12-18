"use client";

import { useMemo, useState } from "react";
import { mockPosts } from "@/lib/mock-data";
import { AppHeader } from "@/components/features/AppHeader";
import { StoryCard } from "@/components/features/StoryCard";

export function FeedScreen() {
  const [search, setSearch] = useState("");

  const posts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mockPosts;
    return mockPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.username.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <>
      <AppHeader showSearch search={search} onSearch={setSearch} />
      <main className="mx-auto w-full max-w-xl space-y-4 px-4 pb-32 pt-4">
        {posts.length === 0 ? (
          <p className="py-16 text-center text-[#9A7282]">
            কোনো পোস্ট পাওয়া যায় নাই।
          </p>
        ) : (
          posts.map((post) => <StoryCard key={post.id} post={post} />)
        )}
      </main>
    </>
  );
}
