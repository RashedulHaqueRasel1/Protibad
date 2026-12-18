"use client";

import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/ui/logo";

export function AppHeader({
  showSearch = false,
  search,
  onSearch,
}: {
  showSearch?: boolean;
  search?: string;
  onSearch?: (value: string) => void;
}) {
  const { goTo } = useApp();

  return (
    <header className="sticky top-0 z-20 border-b border-[#F6E3EA] bg-[#FFF5F7]/90 backdrop-blur">
      <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
        <button onClick={() => goTo("feed")} aria-label="protibad.me home">
          <Logo size={40} />
        </button>
        {showSearch ? (
          <input
            value={search}
            onChange={(e) => onSearch?.(e.target.value)}
            placeholder="শিরোনাম / username দিয়ে খুঁজুন"
            className="min-w-0 flex-1 rounded-full border border-[#F3D9E2] bg-white px-4 py-2 text-sm outline-none placeholder:text-[#B98A99] focus:border-[#E87AA5]"
          />
        ) : (
          <span className="flex-1" />
        )}
        <button
          onClick={() => goTo("notifications")}
          aria-label="নোটিফিকেশন"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-sm ring-1 ring-[#F6E3EA]"
        >
          🔔
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#D6336C] ring-2 ring-white" />
        </button>
      </div>
    </header>
  );
}
