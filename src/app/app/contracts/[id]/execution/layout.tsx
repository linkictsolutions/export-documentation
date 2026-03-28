import type { ReactNode } from "react";
import { ExecutionSidebar } from "@/components/layout/execution-sidebar";

export default async function ContractExecutionLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="input-shell">
      <ExecutionSidebar contractId={id} />
      <div className="input-content">{children}</div>
    </div>
  );
}
