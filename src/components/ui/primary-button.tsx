import type { ButtonHTMLAttributes } from "react";

export function PrimaryButton({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`w-full rounded-2xl bg-[#D6336C] py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#C2255C] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}
