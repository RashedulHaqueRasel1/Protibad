"use client";

import { useApp } from "@/context/AppContext";
import { mockPosts } from "@/lib/mock-data";
import { AppHeader } from "@/components/features/AppHeader";
import { Avatar } from "@/components/ui/avatar";

const settings = [
  { icon: "📘", label: "Follow Facebook Page" },
  { icon: "👥", label: "Join Facebook Group" },
  { icon: "💬", label: "Feedback / Support" },
];

export function ProfileScreen() {
  const { profile, logout } = useApp();
  const myPosts = mockPosts.slice(0, 2);

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-xl px-4 pb-32 pt-5">
        <section className="rounded-[22px] border border-[#F3E6EC] bg-white p-5 shadow-[0_4px_16px_rgba(214,51,108,0.04)]">
          <div className="flex items-center gap-4">
            <Avatar
              initial={profile.avatarInitial}
              color={profile.avatarColor}
              size={72}
            />
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-[#2B1220]">
                {profile.username}
              </h1>
              <p className="mt-0.5 text-sm text-[#9A7282]">
                {profile.dateOfBirth
                  ? `জন্ম তারিখ: ${profile.dateOfBirth}`
                  : "জন্ম তারিখ দেওয়া হয় নাই"}
              </p>
            </div>
          </div>
        </section>

        <h2 className="mt-7 text-lg font-bold text-[#2B1220]">আমার পোস্ট</h2>
        <div className="mt-3 space-y-3">
          {myPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-[22px] border border-[#F3E6EC] bg-white p-4"
            >
              <p className="font-semibold text-[#2B1220]">{post.title}</p>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#6E4554]">
                {post.description}
              </p>
              <p className="mt-2 text-[13px] text-[#9A7282]">
                {post.timeAgo} • সাপোর্ট {post.supportCount} • মন্তব্য{" "}
                {post.commentCount}
              </p>
            </article>
          ))}
        </div>

        <h2 className="mt-7 text-lg font-bold text-[#2B1220]">⚙️ Settings</h2>
        <div className="mt-3 overflow-hidden rounded-[22px] border border-[#F3E6EC] bg-white">
          {settings.map((item, i) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 px-4 py-3.5 text-left font-medium text-[#2B1220] hover:bg-[#FFF5F7] ${
                i > 0 ? "border-t border-[#F9EDF1]" : ""
              }`}
            >
              <span>{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              <span className="text-[#C9A3B1]">›</span>
            </button>
          ))}
        </div>

        <button
          onClick={logout}
          className="mt-6 w-full rounded-2xl border border-[#F6C9D8] bg-white py-3.5 font-semibold text-[#D6336C]"
        >
          Log out
        </button>
        <p className="mt-2 text-center text-[13px] text-[#9A7282]">
          এটা one-time account — log out করলেই account শেষ।
        </p>
      </main>
    </>
  );
}
