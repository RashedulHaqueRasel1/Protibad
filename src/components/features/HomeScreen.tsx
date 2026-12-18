"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/ui/logo";
import { PrimaryButton } from "@/components/ui/primary-button";

export function HomeScreen() {
  const { goTo } = useApp();
  const [agreed, setAgreed] = useState(false);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pb-10 pt-5">
      <div className="flex items-center gap-2.5">
        <Logo size={42} />
        <span className="text-lg font-bold text-[#A92451]">protibad.me</span>
      </div>

      <div className="mt-14 flex flex-col items-center text-center">
        <Logo size={96} />
        <h1 className="mt-6 text-[30px] font-bold leading-snug text-[#2B1220]">
          নাম ছাড়া, ভয় ছাড়া —
          <br />
          চুপ থাকবো না।
        </h1>
        <p className="mt-4 max-w-sm leading-relaxed text-[#6E4554]">
          তোমার ঘটনা anonymous ভাবে বলো। কেউ তোমার আসল নাম জানবে না।
          অন্য মেয়েরা তোমার পাশে দাঁড়াবে, সাহস পাবে।
        </p>
      </div>

      <div className="mt-auto pt-12">
        <label className="flex cursor-pointer items-start gap-3 rounded-[22px] border border-[#F3E6EC] bg-white p-4 shadow-[0_4px_16px_rgba(214,51,108,0.04)]">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#D6336C]"
          />
          <span className="text-[15px] leading-relaxed text-[#4A2A36]">
            আমি <strong>১৮+</strong> এবং{" "}
            <span className="font-semibold text-[#D6336C]">
              Terms &amp; Condition
            </span>{" "}
            মেনে নিচ্ছি
          </span>
        </label>
        <PrimaryButton
          className="mt-4"
          disabled={!agreed}
          onClick={() => goTo("setup")}
        >
          শুরু করুন
        </PrimaryButton>
      </div>
    </main>
  );
}
