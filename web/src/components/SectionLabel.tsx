import type { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="block w-6 h-[2px] bg-zinc-900" />
      <span className="text-xs font-bold tracking-widest text-zinc-900 uppercase">
        {children}
      </span>
    </div>
  );
}
