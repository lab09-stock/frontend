import Sidebar from "@/src/components/Sidebar";
import Header from "@/src/components/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col bg-gray-50">
        <Header />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
