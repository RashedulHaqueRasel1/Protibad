"use client";

import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import { PrimaryButton } from "@/components/ui/primary-button";
import { TextField } from "@/components/ui/text-field";

export function SetupScreen() {
  const { goTo, profile, setProfile } = useApp();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pb-10 pt-5">
      <div className="flex items-center gap-3">
        <button
          onClick={() => goTo("home")}
          aria-label="ফিরে যান"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#F6E3EA]"
        >
          ←
        </button>
        <Logo size={40} />
      </div>

      <div className="mt-10 flex flex-col items-center text-center">
        <Avatar
          initial={profile.avatarInitial}
          color={profile.avatarColor}
          size={84}
        />
        <h1 className="mt-5 text-2xl font-bold text-[#2B1220]">
          তোমার anonymous পরিচয়
        </h1>
        <p className="mt-2 max-w-sm text-[#6E4554]">
          তোমার জন্য একটা username বানানো হইছে। চাইলে বদলে নিতে পারো।
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <TextField
          label="Username"
          value={profile.username}
          onChange={(e) =>
            setProfile({
              ...profile,
              username: e.target.value,
              avatarInitial: e.target.value.charAt(0) || "শ",
            })
          }
        />
        <TextField
          label="জন্ম তারিখ"
          type="date"
          value={profile.dateOfBirth}
          onChange={(e) =>
            setProfile({ ...profile, dateOfBirth: e.target.value })
          }
        />
        <div className="rounded-[22px] border border-[#F3E6EC] bg-white p-4 text-sm leading-relaxed text-[#6E4554]">
          🔒 তোমার আসল নাম, ছবি বা ফোন নম্বর কেউ দেখবে না। এই পরিচয়টাই
          সবাই দেখবে।
        </div>
      </div>

      <PrimaryButton className="mt-auto" onClick={() => goTo("feed")}>
        এগিয়ে যান
      </PrimaryButton>
    </main>
  );
}
