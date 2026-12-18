"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { mockComments, mockPosts } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import type { CommentReply } from "@/types/protibad.types";

function CommentRow({
  comment,
  nested = false,
}: {
  comment: CommentReply;
  nested?: boolean;
}) {
  return (
    <div className={nested ? "ml-12" : ""}>
      <div className="rounded-[18px] border border-[#F3E6EC] bg-white p-3.5">
        <div className="flex items-center gap-2.5">
          <Avatar
            initial={comment.avatarInitial}
            color={comment.avatarColor}
            size={36}
          />
          <div>
            <p className="text-sm font-semibold text-[#2B1220]">
              {comment.username}
            </p>
            <p className="text-xs text-[#9A7282]">{comment.timeAgo}</p>
          </div>
        </div>
        <p className="mt-2 leading-relaxed text-[#4A2A36]">{comment.text}</p>
        <button className="mt-2.5 rounded-full bg-[#FDE8EF] px-3.5 py-1 text-[13px] font-semibold text-[#A92451]">
          উত্তর দিন
        </button>
      </div>
    </div>
  );
}

export function CommentsScreen() {
  const { goTo } = useApp();
  const [draft, setDraft] = useState("");
  const post = mockPosts[0];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-[#F6E3EA] bg-[#FFF5F7]/90 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
          <button
            onClick={() => goTo("feed")}
            aria-label="ফিরে যান"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#F6E3EA]"
          >
            ←
          </button>
          <h1 className="flex-1 text-lg font-bold text-[#2B1220]">
            মন্তব্য / Comments
          </h1>
          <Logo size={36} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-6 pt-4">
        <article className="rounded-[22px] border border-[#F3E6EC] bg-white p-4">
          <div className="flex items-center gap-3">
            <Avatar
              initial={post.avatarInitial}
              color={post.avatarColor}
              size={40}
            />
            <div>
              <p className="font-semibold text-[#2B1220]">{post.username}</p>
              <p className="text-[13px] text-[#9A7282]">{post.timeAgo}</p>
            </div>
          </div>
          <h2 className="mt-3 font-bold text-[#2B1220]">{post.title}</h2>
          <p className="mt-1 line-clamp-2 leading-relaxed text-[#4A2A36]">
            {post.description}
          </p>
        </article>

        <div className="mt-5 space-y-3">
          {mockComments.map((comment) => (
            <div key={comment.id} className="space-y-2.5">
              <CommentRow comment={comment} />
              {comment.replies.map((reply) => (
                <CommentRow key={reply.id} comment={reply} nested />
              ))}
            </div>
          ))}
        </div>
      </main>

      <div className="sticky bottom-0 border-t border-[#F6E3EA] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center gap-2 px-4 py-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="মন্তব্য লিখুন…"
            className="min-w-0 flex-1 rounded-full border border-[#F3D9E2] bg-[#FFF5F7] px-4 py-2.5 outline-none placeholder:text-[#B98A99] focus:border-[#E87AA5]"
          />
          <button
            disabled={!draft.trim()}
            onClick={() => setDraft("")}
            className="shrink-0 rounded-full bg-[#D6336C] px-5 py-2.5 font-semibold text-white disabled:opacity-40"
          >
            পাঠান
          </button>
        </div>
      </div>
    </div>
  );
}
