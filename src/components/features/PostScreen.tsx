"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { AppHeader } from "@/components/features/AppHeader";
import { PrimaryButton } from "@/components/ui/primary-button";
import { TextField } from "@/components/ui/text-field";

export function PostScreen() {
  const { goTo } = useApp();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-xl px-4 pb-32 pt-5">
        <h1 className="text-2xl font-bold text-[#2B1220]">
          তোমার ঘটনা বলো
        </h1>
        <p className="mt-1 text-[#6E4554]">
          নাম ছাড়াই পোস্ট হবে। অভিযুক্তের নাম/ছবি/নম্বর দিও না।
        </p>

        <div className="mt-6 space-y-4">
          <TextField
            label="শিরোনাম"
            placeholder="যেমন: বাসে আজ চুপ থাকি নাই"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[#5C3744]">
              Description
            </span>
            <textarea
              rows={8}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="তোমার ঘটনাটা লিখো… কী হইছিল, তুমি কীভাবে প্রতিবাদ করলা?"
              className="w-full resize-none rounded-2xl border border-[#F3D9E2] bg-white px-4 py-3 leading-relaxed text-[#2B1220] outline-none placeholder:text-[#B98A99] focus:border-[#E87AA5] focus:ring-2 focus:ring-[#FDE8EF]"
            />
          </label>
          <TextField
            label="Location (optional)"
            placeholder="যেমন: মিরপুর, ঢাকা"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <PrimaryButton
          className="mt-6"
          disabled={!title.trim() || !description.trim()}
          onClick={() => goTo("feed")}
        >
          পোস্ট করুন
        </PrimaryButton>
      </main>
    </>
  );
}
