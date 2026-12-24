
"use client";
import React from "react";
import CursorTracker from "@/components/ui/CursorTracker";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CursorTracker />
      {children}
    </>
  );
}

