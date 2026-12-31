"use client";

import { useRouter } from "next/navigation";

import type { Service } from "@/features/demo/data/services";
import { useDemoStore } from "@/features/demo/stores/demo-store";

import { Button } from "./button";

export function ServiceRequestButton({ service }: { service: Service }) {
  const router = useRouter();
  const startRequest = useDemoStore((state) => state.startRequest);

  if (!service.canRequest) return <Button disabled>곧 신청할 수 있어요</Button>;

  return (
    <Button
      onClick={() => {
        startRequest(service.name);
        router.push("/request");
      }}
    >
      견적 신청하기
    </Button>
  );
}
