"use client";

import { useState } from "react";

export type SupportState = "none" | "support" | "unsupport";

export function useSupport(initialSupport: number, initialUnsupport: number) {
  const [state, setState] = useState<SupportState>("none");

  const supportCount = initialSupport + (state === "support" ? 1 : 0);
  const unsupportCount = initialUnsupport + (state === "unsupport" ? 1 : 0);

  const toggle = (next: Exclude<SupportState, "none">) =>
    setState((prev) => (prev === next ? "none" : next));

  return { state, supportCount, unsupportCount, toggle };
}
