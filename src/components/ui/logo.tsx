import Image from "next/image";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/logo.webp"
      alt="protibad.me logo"
      width={size}
      height={size}
      className="rounded-full object-cover"
      style={{ width: size, height: size }}
      priority
    />
  );
}
