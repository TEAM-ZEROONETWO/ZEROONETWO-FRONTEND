import { AgentWidget } from "@/features/agent/components/agent-widget";

export default function DemoLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b border-gray-200 px-6 py-4 font-bold">데모 쇼핑몰</header>
      <main className="p-6">{children}</main>
      <AgentWidget />
    </>
  );
}
