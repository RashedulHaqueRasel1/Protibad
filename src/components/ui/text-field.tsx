import type { InputHTMLAttributes } from "react";

export function TextField({
  label,
  ...props
}: { label?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-[#5C3744]">
          {label}
        </span>
      )}
      <input
        className="w-full rounded-2xl border border-[#F3D9E2] bg-white px-4 py-3 text-[#2B1220] outline-none placeholder:text-[#B98A99] focus:border-[#E87AA5] focus:ring-2 focus:ring-[#FDE8EF]"
        {...props}
      />
    </label>
  );
}
