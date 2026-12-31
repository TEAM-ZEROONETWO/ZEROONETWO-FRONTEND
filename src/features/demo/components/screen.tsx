import Image from "next/image";
import type { ReactNode } from "react";

interface ScreenProps {
  header?: ReactNode;
  children: ReactNode;
  /** 스크롤과 상관없이 아래에 고정되는 영역 */
  footer?: ReactNode;
  mainClassName?: string;
}

export function Screen({ header, children, footer, mainClassName = "" }: ScreenProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      {header}
      <main
        className={`min-h-0 flex-1 animate-demo-screen scrollbar-none overflow-y-auto ${mainClassName}`}
      >
        {children}
      </main>
      {footer}
      <HomeIndicator />
    </div>
  );
}

// 상태바와 홈 표시줄은 PC에서 휴대폰 틀로 보여 줄 때만 그린다. 실제 휴대폰에는 이미 있다.
export function StatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Image
      src={`/demo/status-bar-${tone}.svg`}
      alt=""
      width={375}
      height={44}
      loading="eager"
      className="hidden shrink-0 sm:block"
    />
  );
}

export function HomeIndicator({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute bottom-2 left-1/2 z-40 hidden h-[5px] w-[134px] -translate-x-1/2 rounded-full sm:block ${tone === "dark" ? "bg-black" : "bg-white"}`}
    />
  );
}

export function FixedFooter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex shrink-0 gap-2 bg-white px-4 pt-2 pb-7.5 *:flex-1 ${className}`}>
      {children}
    </div>
  );
}

export function Divider() {
  return <div aria-hidden className="h-2 shrink-0 bg-demo-surface" />;
}
