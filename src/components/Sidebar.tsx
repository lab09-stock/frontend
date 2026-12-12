"use client";
import Image from "next/image";
import stockFlowLogo from "@/src/assets/stockFlow.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Archive, Shapes, ArrowLeftRight } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/produtos", label: "Produtos", icon: Archive },
  { href: "/categorias", label: "Categorias", icon: Shapes },
  { href: "/movimentacoes", label: "Movimentações", icon: ArrowLeftRight },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col gap-6 border-r border-gray-200 bg-gray-100 p-4 text-gray-900">
      <div className="flex items-center gap-3 px-2">
        <Image src={stockFlowLogo} alt="StockFlow" width={40} height={40} />
        <span className="text-xl font-semibold">StockFlow</span>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
              pathname.startsWith(href)
                ? "bg-blue-600 font-medium text-white"
                : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
