"use client";

import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/motion/PageTransition";
import { Toaster } from "@/components/ui/toaster";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen text-white flex flex-col"
      style={{ background: "linear-gradient(135deg, #020818 0%, #040d24 50%, #020818 100%)" }}
    >
      <Navbar />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Toaster />
    </div>
  );
}
