"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useSupport } from "@/hooks/useSupport";
import { Avatar } from "@/components/ui/avatar";
import type { StoryPost } from "@/types/protibad.types";

export function StoryCard({ post }: { post: StoryPost }) {
  const { goTo } = useApp();
  const [expanded, setExpanded] = useState(false);
  const { state, supportCount, unsupportCount, toggle } = useSupport(
    post.supportCount,
    post.unsupportCount,
  );

  const isLong = post.description.length > 140;
  const shown =
    expanded || !isLong
      ? post.description
      : `${post.description.slice(0, 140)}…`;

  return (
    <article className="rounded-[22px] border border-[#F3E6EC] bg-white p-4 shadow-[0_4px_16px_rgba(214,51,108,0.04)]">
      <div className="flex items-center gap-3">
        <Avatar initial={post.avatarInitial} color={post.avatarColor} />
        <div className="min-w-0">
          <p className="truncate font-semibold text-[#2B1220]">
            {post.username}
          </p>
          <p className="text-[13px] text-[#9A7282]">
            {post.timeAgo}
            {post.location ? ` • ${post.location}` : ""}
          </p>
        </div>
      </div>

      <h3 className="mt-3 text-[17px] font-bold leading-snug text-[#2B1220]">
        {post.title}
      </h3>
      <p className="mt-1.5 leading-relaxed text-[#4A2A36]">
        {shown}{" "}
        {isLong && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="font-semibold text-[#D6336C]"
          >
            {expanded ? "কম দেখুন" : "আরো পড়ুন"}
          </button>
        )}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => toggle("support")}
          className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
            state === "support"
              ? "border-[#D6336C] bg-[#D6336C] text-white"
              : "border-[#F6C9D8] bg-[#FDE8EF] text-[#A92451]"
          }`}
        >
          🤍 সাপোর্ট {supportCount}
        </button>
        <button
          onClick={() => toggle("unsupport")}
          className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
            state === "unsupport"
              ? "border-[#868E96] bg-[#868E96] text-white"
              : "border-[#E3E3E6] bg-[#F2F2F3] text-[#5C3744]"
          }`}
        >
          আনসাপোর্ট {unsupportCount}
        </button>
        <button
          onClick={() => goTo("comments")}
          className="rounded-full border border-[#F3E6EC] bg-white px-4 py-1.5 text-sm font-semibold text-[#5C3744]"
        >
          💬 {post.commentCount}
        </button>
      </div>
    </article>
  );
}
