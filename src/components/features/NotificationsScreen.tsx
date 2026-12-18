"use client";

import { useApp } from "@/context/AppContext";
import { mockNotifications } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import type { AppNotification } from "@/types/protibad.types";

function NotificationRow({ item }: { item: AppNotification }) {
  return (
    <div className="flex items-center gap-3 rounded-[18px] border border-[#F3E6EC] bg-white p-3.5">
      <Avatar initial={item.avatarInitial} color={item.avatarColor} size={44} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-[#2B1220]">
          {item.username}
        </p>
        <p className="text-sm leading-snug text-[#6E4554]">{item.text}</p>
        <p className="mt-0.5 text-xs text-[#9A7282]">{item.timeAgo}</p>
      </div>
      {item.unread && (
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D6336C]" />
      )}
    </div>
  );
}

export function NotificationsScreen() {
  const { goTo } = useApp();
  const today = mockNotifications.filter((n) => n.group === "today");
  const yesterday = mockNotifications.filter((n) => n.group === "yesterday");

  return (
    <>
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
            নোটিফিকেশন
          </h1>
          <Logo size={36} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl px-4 pb-32 pt-4">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-[#2B1220]">আজ</h2>
          <span className="rounded-full bg-[#FDE8EF] px-2.5 py-0.5 text-xs font-semibold text-[#A92451]">
            ৩টি নতুন
          </span>
        </div>
        <div className="mt-3 space-y-3">
          {today.map((item) => (
            <NotificationRow key={item.id} item={item} />
          ))}
        </div>

        <h2 className="mt-7 font-bold text-[#2B1220]">গতকাল</h2>
        <div className="mt-3 space-y-3">
          {yesterday.map((item) => (
            <NotificationRow key={item.id} item={item} />
          ))}
        </div>
      </main>
    </>
  );
}
