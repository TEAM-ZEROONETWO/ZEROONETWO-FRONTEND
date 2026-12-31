"use client";

import { Fragment, useState } from "react";

import { SubHeader } from "@/features/demo/components/header";
import { Divider, Screen } from "@/features/demo/components/screen";

const GROUPS = [
  {
    title: "이사",
    items: [
      { label: "견적과 예약", description: "새 견적, 예약 확정, 일정 변경", isOn: true },
      { label: "채팅", description: "업체가 보낸 메시지", isOn: true },
    ],
  },
  {
    title: "이사 후",
    items: [
      {
        label: "파손·분실 접수 기한",
        description: "기한이 끝나기 전에 알려 드려요",
        isOn: true,
      },
      {
        label: "문의 진행 상황",
        description: "답변 도착, 보상 결정, 입금 예정일",
        isOn: true,
      },
    ],
  },
  {
    title: "혜택",
    items: [{ label: "이벤트와 할인", description: "쿠폰과 할인 소식", isOn: false }],
  },
];

export function NotificationSettingsScreen() {
  const [isPushOn, setIsPushOn] = useState(true);

  return (
    <Screen header={<SubHeader title="알림 설정" backHref="/my" />} mainClassName="pb-6">
      <SettingRow
        label="앱 푸시 알림"
        description="꺼 두면 아래 알림을 모두 받지 않아요"
        isOn={isPushOn}
        onToggle={() => setIsPushOn((prev) => !prev)}
      />
      {GROUPS.map((group) => (
        <Fragment key={group.title}>
          <Divider />
          <h2 className="px-4 pt-5 pb-1 text-title">{group.title}</h2>
          {group.items.map((item) => (
            <GroupSetting key={item.label} {...item} isPushOn={isPushOn} />
          ))}
        </Fragment>
      ))}
    </Screen>
  );
}

interface GroupSettingProps {
  label: string;
  description: string;
  isOn: boolean;
  isPushOn: boolean;
}

function GroupSetting({ isOn: initialIsOn, isPushOn, ...item }: GroupSettingProps) {
  const [isOn, setIsOn] = useState(initialIsOn);

  return (
    <SettingRow
      {...item}
      isOn={isPushOn && isOn}
      isDisabled={!isPushOn}
      onToggle={() => setIsOn((prev) => !prev)}
    />
  );
}

interface SettingRowProps {
  label: string;
  description: string;
  isOn: boolean;
  isDisabled?: boolean;
  onToggle: () => void;
}

function SettingRow({ label, description, isOn, isDisabled = false, onToggle }: SettingRowProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-3.5">
      <div className="flex flex-1 flex-col gap-0.5">
        <h3 className="text-body font-medium">{label}</h3>
        <p className="text-caption text-demo-caption">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-label={label}
        disabled={isDisabled}
        onClick={onToggle}
        className={`h-7 w-12 rounded-full p-0.5 transition-colors enabled:cursor-pointer ${isOn ? "bg-demo-primary" : "bg-demo-line-strong"}`}
      >
        <span
          className={`block size-6 rounded-full bg-white transition-transform ${isOn ? "translate-x-5" : ""}`}
        />
      </button>
    </div>
  );
}
