import type { ReactNode } from "react";
export default function DevelopersGroupLayout({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh bg-white text-neutral-900">{children}</main>;
}
