import { SubHeader } from "@/features/demo/components/header";
import { Screen } from "@/features/demo/components/screen";
import { COUPONS } from "@/features/demo/data/my";

export function CouponsScreen() {
  return (
    <Screen
      header={<SubHeader title="쿠폰함" backHref="/my" />}
      mainClassName="bg-demo-surface p-4"
    >
      <h2 className="pb-3 text-title">
        쓸 수 있는 쿠폰 <span className="text-demo-primary">{COUPONS.length}</span>
      </h2>
      <ul className="flex flex-col gap-3">
        {COUPONS.map((coupon) => (
          <li key={coupon.name} className="flex flex-col gap-0.5 rounded-xl bg-white px-5 py-4.5">
            <strong className="text-title-lg text-demo-primary">{coupon.discount} 할인</strong>
            <span className="text-body font-medium">{coupon.name}</span>
            <span className="pt-1.5 text-caption text-demo-caption">
              {coupon.condition} · {coupon.until}까지
            </span>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
