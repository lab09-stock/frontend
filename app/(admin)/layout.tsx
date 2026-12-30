import { Suspense } from "react";
import Sidebar from "@/src/components/Sidebar";
import Header from "@/src/components/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar reads the URL, so it needs Suspense to be prerendered */}
      <Suspense
        fallback={<aside className="w-64 border-r border-gray-200 bg-gray-100" />}
      >
        <Sidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col bg-gray-50">
        <Header />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
