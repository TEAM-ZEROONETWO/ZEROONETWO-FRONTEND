import { SubHeader } from "@/features/demo/components/header";
import { InfoRow } from "@/features/demo/components/info-row";
import { Divider, Screen } from "@/features/demo/components/screen";

export function ContractScreen() {
  return (
    <Screen
      header={<SubHeader title="견적서와 계약 내용" backHref="/move" />}
      mainClassName="pb-10"
    >
      <section className="flex flex-col gap-3 px-4 py-5">
        <h2 className="text-title">계약 정보</h2>
        <dl className="flex flex-col gap-3">
          <InfoRow label="업체" value="한결이사" />
          <InfoRow label="이사 종류" value="포장이사" />
          <InfoRow label="이사 날짜" value="2026.12.15 (화) 오전 8:00" />
          <InfoRow label="출발지" value="전주 완산구, 2층" />
          <InfoRow label="도착지" value="서울 신촌동, 3층" />
          <InfoRow label="짐" value="7개" />
        </dl>
      </section>
      <Divider />
      <section className="flex flex-col gap-3 px-4 py-5">
        <h2 className="text-title">견적 내역</h2>
        <dl className="flex flex-col gap-3">
          <InfoRow label="차량과 운반" value="280,000원" />
          <InfoRow label="포장과 자재" value="90,000원" />
          <InfoRow label="계단 작업" value="50,000원" />
        </dl>
        <dl className="border-t border-demo-line pt-3">
          <InfoRow label="총 금액" value="420,000원" strong />
        </dl>
      </section>
      <Divider />
      <section className="flex flex-col gap-3 px-4 py-5">
        <h2 className="text-title">파손과 분실</h2>
        <p className="text-body text-demo-description">
          이사가 끝나면 짐 상태를 바로 확인해 주세요. 파손되거나 없어진 짐은 접수 기한 안에 사진과
          함께 알려 주셔야 보상을 확인할 수 있어요.
        </p>
      </section>
    </Screen>
  );
}
