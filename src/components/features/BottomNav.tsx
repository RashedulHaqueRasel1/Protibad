"use client";

import { useApp } from "@/context/AppContext";
import type { Screen } from "@/types/protibad.types";

export function BottomNav() {
  const { screen, goTo } = useApp();

  const item = (target: Screen, icon: string, label: string) => (
    <button
      onClick={() => goTo(target)}
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full text-xl transition ${
        screen === target ? "bg-[#FDE8EF]" : "hover:bg-[#FFF0F4]"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center">
      <div className="pointer-events-auto flex items-end gap-6 rounded-full border border-white/70 bg-white/75 px-6 py-2 shadow-lg shadow-[#D6336C]/10 backdrop-blur-md">
        {item("feed", "🏠", "Feed")}
        <button
          onClick={() => goTo("post")}
          aria-label="Post"
          className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#D6336C] text-3xl font-light text-white shadow-lg shadow-[#D6336C]/30 transition hover:bg-[#C2255C]"
        >
          +
        </button>
        {item("profile", "👤", "Profile")}
      </div>
    </nav>
  );
}
