"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/motion/PageTransition";
import { Toaster } from "@/components/ui/toaster";

const sectionColors: Record<string, string> = {
  "home": "52 115 247",
  "grammar": "113 106 238",
  "vocabulary": "29 177 113",
  "verbs": "27 173 180",
  "phrasal-verbs": "206 85 163",
  "reading": "168 85 247",
  "routine": "221 149 50",
  "exercises": "35 151 228",
  "level-test": "225 104 94",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const section = usePathname().split("/")[1] || "home";

  const color = sectionColors[section];
  const backgroundImage = color && [
    `radial-gradient(ellipse 70rem 46rem at 8% 0%, rgb(${color} / 23%), transparent 74%)`,
    `radial-gradient(ellipse 50rem 36rem at 100% 9rem, rgb(${color} / 7%), transparent 78%)`,
    "linear-gradient(155deg, #060c20, #020617 65%)",
  ].join(", ");

  return (
    <div
      className="min-h-screen text-white flex flex-col"
      style={{ background: "linear-gradient(135deg, #020818 0%, #040d24 50%, #020818 100%)" }}
    >
      <Navbar sectionColor={color} />
      <main className="flex-1" style={{ backgroundImage }}>
        {section === "home" ? children : <PageTransition>{children}</PageTransition>}
      </main>
      <Toaster />
    </div>
  );
}
