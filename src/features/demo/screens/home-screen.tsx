import Image from "next/image";
import Link from "next/link";

import { TabHeader } from "@/features/demo/components/header";
import { HomeServices } from "@/features/demo/components/home-services";
import { NeighborReviewShelf } from "@/features/demo/components/neighbor-review-shelf";
import { Photo } from "@/features/demo/components/photo";
import { RequestDraftCard } from "@/features/demo/components/request-draft-card";
import { Divider, Screen } from "@/features/demo/components/screen";
import { ServiceShelf } from "@/features/demo/components/service-shelf";
import { TabBar } from "@/features/demo/components/tab-bar";
import { FOOTER_LINKS } from "@/features/demo/data/home";
import { RECOMMENDED_SERVICES, SERVICE_SHELVES } from "@/features/demo/data/services";

export function HomeScreen() {
  return (
    <Screen
      header={
        <TabHeader
          title="짐줘"
          logo={
            <Image
              src="/demo/logo.svg"
              alt="짐줘"
              width={67}
              height={26}
              className="h-6.5 w-auto"
            />
          }
        />
      }
      footer={<TabBar active="home" />}
    >
      <section className="px-4 pt-5">
        <h2 className="text-headline">
          새로운 집으로,
          <br />
          편하게 옮겨요
        </h2>
        <p className="text-body text-demo-caption">이사부터 청소까지 한 번에 맡겨 보세요</p>
      </section>
      <HomeServices />
      <RequestDraftCard />
      <Divider />

      <section className="flex flex-col gap-6 px-4 pt-5 pb-9">
        <h2 className="text-title">추천 서비스</h2>
        <ul className="grid grid-cols-2 gap-x-2 gap-y-5">
          {RECOMMENDED_SERVICES.map((service) => (
            <li key={service.id}>
              <Link href={`/services/${service.id}`} className="block">
                <Photo
                  src={service.photo}
                  alt=""
                  width={240}
                  height={189}
                  className="h-33 w-full"
                />
                <h3 className="pt-2.5 text-title">{service.name}</h3>
                <p className="text-caption text-demo-caption">{service.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Divider />

      <NeighborReviewShelf kind="services" />
      <Divider />

      {SERVICE_SHELVES.map((shelf) => (
        <ServiceShelf key={shelf.title} {...shelf} />
      ))}
      <Divider />

      <NeighborReviewShelf kind="houses" />

      <footer className="flex flex-col gap-5 border-t border-demo-line bg-demo-surface px-4 pt-7 pb-30 text-caption text-demo-caption">
        <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-demo-description">
          {FOOTER_LINKS.map((link) => (
            <li key={link}>{link}</li>
          ))}
        </ul>
        <address className="flex flex-col gap-1 not-italic">
          <strong className="font-medium text-demo-description">주식회사 짐줘</strong>
          <span>대표이사 : 홍길동 | 사업자등록번호 : 000-00-00000</span>
          <span>통신판매업신고 : 0000-가상시-00000호</span>
          <span>주소 : 가상시 가상구 가상로 0, 0층</span>
          <span>대표번호 : 0000-0000</span>
        </address>
        <p>
          짐줘는 업체와 이용자를 이어 드리는 서비스로, 거래의 당사자가 아닙니다. 계약과 이사 중 생긴
          사고의 책임은 업체와 이용자에게 있습니다. 다만 다툼이 생기면 해결을 도와드릴 수 있습니다.
        </p>
      </footer>
    </Screen>
  );
}
