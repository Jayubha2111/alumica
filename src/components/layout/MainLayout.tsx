"use client";

import { usePathname } from "next/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isHome = pathname === "/";

  return (
    <main className={isHome ? "" : "pt-20 lg:pt-18"}>
      {children}
    </main>
  );
}