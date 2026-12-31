"use client";

import { useRouter } from "next/navigation";

import type { Company } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

import { Button, ButtonLink } from "./button";
import { FixedFooter } from "./screen";

export function CompanyActions({ company }: { company: Company }) {
  const router = useRouter();
  const book = useDemoStore((state) => state.book);

  return (
    <FixedFooter className="border-t border-demo-line pt-3">
      <ButtonLink variant="outline" href={`/chats/${company.id}`}>
        채팅하기
      </ButtonLink>
      <Button
        onClick={() => {
          book(company.id);
          router.push("/quotes/bookings");
        }}
      >
        {company.quote.price / 10000}만원에 예약
      </Button>
    </FixedFooter>
  );
}
