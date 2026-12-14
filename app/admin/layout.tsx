"use client";

import { ReactNode } from "react";
import { useAuth } from "@/context";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-gray-100">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
