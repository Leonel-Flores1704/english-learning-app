"use client";

import { create } from "zustand";

export type ToastKind = "default" | "success" | "error";

export type ToastItem = {
  id: string;
  kind: ToastKind;
  title?: string;
  message: string;
  createdAt: number;
};

type ToastState = {
  toasts: ToastItem[];
  push: (t: Omit<ToastItem, "id" | "createdAt"> & { id?: string; createdAt?: number }) => string;
  remove: (id: string) => void;
  clear: () => void;
};

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (t) => {
    const id = t.id ?? uid();
    const toast: ToastItem = {
      id,
      kind: t.kind,
      title: t.title,
      message: t.message,
      createdAt: t.createdAt ?? Date.now(),
    };
    set((s) => ({ toasts: [toast, ...s.toasts].slice(0, 4) }));
    return id;
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
  clear: () => set({ toasts: [] }),
}));

export const toast = {
  message(message: string, title?: string) {
    return useToastStore.getState().push({ kind: "default", message, title });
  },
  success(message: string, title = "Listo") {
    return useToastStore.getState().push({ kind: "success", message, title });
  },
  error(message: string, title = "Error") {
    return useToastStore.getState().push({ kind: "error", message, title });
  },
};

