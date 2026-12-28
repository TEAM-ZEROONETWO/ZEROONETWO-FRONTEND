import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "어드민",
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-gray-200 p-6">
        <p className="font-bold">상담사 어드민</p>
        <nav className="mt-6">
          <Link href="/admin">문의 관리</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
