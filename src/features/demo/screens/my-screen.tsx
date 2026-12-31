import Link from "next/link";

import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { MyStats } from "@/features/demo/components/my-stats";
import { Screen } from "@/features/demo/components/screen";

// href가 없는 메뉴는 시연에 쓰지 않아 모양만 보여 준다.
const MENUS: { title: string; items: { label: string; href?: string }[] }[] = [
  {
    title: "내 이용 내역",
    items: [
      { label: "예약한 이사", href: "/move" },
      { label: "작성한 리뷰", href: "/my/reviews" },
      { label: "쿠폰함", href: "/my/coupons" },
      { label: "알림 설정", href: "/notifications/settings" },
    ],
  },
  {
    title: "고객센터",
    items: [
      { label: "공지사항", href: "/my/notices" },
      { label: "자주 묻는 질문", href: "/my/faq" },
      { label: "고객 상담" },
      { label: "서비스 이용약관" },
      { label: "개인정보 처리방침" },
    ],
  },
];

export function MyScreen() {
  return (
    <Screen header={<SubHeader title="마이페이지" />} mainClassName="bg-demo-surface">
      <section className="flex h-18 items-center gap-3 bg-white pr-4 pl-5">
        <span className="flex size-12 items-center justify-center rounded-full bg-demo-primary-soft text-demo-primary">
          <Icon name="user" size={26} />
        </span>
        <div className="flex-1">
          <h2 className="text-title-lg">김이사 님</h2>
          <p className="text-caption text-demo-caption">프로필 보기</p>
        </div>
        <Icon name="next" size={20} className="text-demo-caption" />
      </section>

      <div className="flex flex-col gap-3 px-4 pt-4 pb-10">
        <MyStats />

        {MENUS.map((menu) => (
          <section key={menu.title} className="rounded-xl bg-white pt-4.5 pb-2">
            <h2 className="px-5 pb-1 text-title">{menu.title}</h2>
            <ul>
              {menu.items.map((item) => (
                <li key={item.label}>
                  <MenuItem {...item} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="flex justify-between px-1 pt-1 text-caption text-demo-caption">
          <span>앱 버전 2.14.0</span>
          <span>로그아웃</span>
        </p>
      </div>
    </Screen>
  );
}

function MenuItem({ label, href }: { label: string; href?: string }) {
  const className = "flex h-12 items-center justify-between pr-4 pl-5 text-body";
  const content = (
    <>
      {label}
      <Icon name="next" size={20} className="text-demo-caption" />
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
