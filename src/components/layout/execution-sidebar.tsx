"use client";

import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

const items = [
  { href: "bookings", label: "Bookings" },
  { href: "staffing", label: "Staffing" },
  { href: "processing", label: "Processing" },
];

export function ExecutionSidebar({ contractId }: { contractId: string }) {
  const pathname = usePathname();

  return (
    <aside className="card input-sidebar">
      <h3>Execution Sheets</h3>
      <p className="sidebar-subtitle">Workbook execution sources used by invoice, packing list, and SI.</p>
      <nav className="sidebar-nav">
        {items.map((item) => {
          const href = `/app/contracts/${contractId}/execution/${item.href}`;
          const active = pathname === href;
          return (
            <Link key={item.href} href={href} className={clsx("sidebar-link", active && "active")}>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
