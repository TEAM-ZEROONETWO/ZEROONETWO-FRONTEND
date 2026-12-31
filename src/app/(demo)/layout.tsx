import { Noto_Sans_KR, Nunito } from "next/font/google";

import { NavigationDirection } from "@/features/demo/components/navigation-direction";

const notoSansKr = Noto_Sans_KR({ weight: ["400", "500", "700"], preload: false });
// 잠금화면 시계에만 쓰는 둥근 숫자 글꼴
const nunito = Nunito({ weight: "700", preload: false, variable: "--font-clock" });

// 휴대폰에서는 화면을 가득 채우고, PC에서는 가운데에 휴대폰 크기로 보여 준다.
export default function DemoLayout({ children }: LayoutProps<"/">) {
  return (
    <div
      className={`demo-app ${notoSansKr.className} ${nunito.variable} flex min-h-dvh items-center justify-center text-demo-title antialiased sm:bg-demo-line`}
    >
      <NavigationDirection />
      <div className="relative h-dvh w-full overflow-hidden bg-white sm:h-[812px] sm:max-h-dvh sm:w-[375px] sm:rounded-[40px] sm:shadow-2xl">
        {children}
      </div>
    </div>
  );
}
