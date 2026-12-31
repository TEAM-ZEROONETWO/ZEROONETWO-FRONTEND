"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "@/features/demo/components/button";
import { DateTimeSheets, formatDate } from "@/features/demo/components/date-time-sheets";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { ItemPhotoUploader } from "@/features/demo/components/item-photo-uploader";
import { ItemPicker } from "@/features/demo/components/item-picker";
import { Presence } from "@/features/demo/components/presence";
import { Screen } from "@/features/demo/components/screen";
import {
  REQUEST_PROGRESS,
  REQUEST_STEPS,
  type RequestStep,
  useDemoStore,
} from "@/features/demo/stores/demo-store";

const MOVE_TYPES = [
  { name: "일반이사", description: "포장해 둔 짐만 옮겨요." },
  { name: "반포장이사", description: "함께 포장하고 큰 가구는 자리에 놓아 드려요." },
  { name: "포장이사", description: "포장부터 정리까지 모두 맡겨요." },
];

const FLEXIBLE_OPTIONS = ["네, 조율할 수 있어요", "아니요, 바꾸기 어려워요"];

export function RequestScreen() {
  const router = useRouter();
  const { request, updateRequest, submitRequest } = useDemoStore();
  const [isDateOpen, setIsDateOpen] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const { step } = request;

  const isDone = (target: RequestStep) =>
    REQUEST_STEPS.indexOf(step) > REQUEST_STEPS.indexOf(target);
  const goTo = (target: RequestStep) => updateRequest({ step: target });

  useEffect(() => {
    // 앞 질문이 남아 있을 때만 새 질문이 보이도록 아래로 내린다.
    if (step !== "type")
      endRef.current
        ?.closest("main")
        ?.scrollTo({ top: endRef.current.offsetTop, behavior: "smooth" });
  }, [step]);

  return (
    <>
      <Screen
        mainClassName="bg-demo-chat"
        header={
          <>
            <SubHeader title={request.service}>
              <Icon name="info" size={20} className="ml-1.5" />
            </SubHeader>
            <div
              role="progressbar"
              aria-label="신청 진행률"
              aria-valuenow={REQUEST_PROGRESS[step]}
              className="h-1 shrink-0 bg-demo-primary-soft"
            >
              <div
                className="h-full rounded-r-xs bg-demo-primary transition-[width] duration-500 ease-demo"
                style={{ width: `${REQUEST_PROGRESS[step]}%` }}
              />
            </div>
          </>
        }
      >
        <div className="flex flex-col items-start gap-[15px] px-4 pt-4 pb-10">
          <Question>
            몇 가지만 알려 주시면 <strong>평균 5곳 이상</strong>에서 견적을 받아요.
          </Question>

          {isDone("type") ? (
            <>
              <Question>어떤 이사가 필요하세요?</Question>
              <Answer onEdit={() => goTo("type")}>{request.moveType}</Answer>
            </>
          ) : (
            <AnswerCard title="어떤 이사가 필요하세요?" className="gap-[9px]">
              {MOVE_TYPES.map((type) => (
                <OptionButton
                  key={type.name}
                  {...type}
                  onClick={() => updateRequest({ moveType: type.name, step: "date" })}
                />
              ))}
            </AnswerCard>
          )}

          {step === "date" && (
            <AnswerCard title="이사 예정일을 알려 주세요." className="gap-3">
              <Button size="sm" onClick={() => setIsDateOpen(true)}>
                날짜 선택
              </Button>
            </AnswerCard>
          )}
          {isDone("date") && (
            <>
              <Question>이사 예정일을 알려 주세요.</Question>
              <Answer onEdit={() => goTo("date")}>
                {formatDate(request.date)} {request.time}
              </Answer>
            </>
          )}

          {step === "flexible" && (
            <AnswerCard title="일정 조율이 가능하세요?" className="gap-[9px]">
              {FLEXIBLE_OPTIONS.map((option) => (
                <OptionButton
                  key={option}
                  name={option}
                  onClick={() => updateRequest({ flexible: option, step: "items" })}
                />
              ))}
            </AnswerCard>
          )}
          {isDone("flexible") && (
            <>
              <Question>일정 조율이 가능하세요?</Question>
              <Answer onEdit={() => goTo("flexible")}>{request.flexible}</Answer>
              {/* 주소를 고르는 화면은 시안에 없어 답한 상태로 보여 준다. */}
              <Question>어디에서 어디로 이사하세요?</Question>
              <Answer>전주 완산구 → 서울 신촌동</Answer>
            </>
          )}

          {step === "items" && (
            <AnswerCard title="옮길 짐을 골라 주세요.">
              <ItemPicker
                selectedIds={request.itemIds}
                onSubmit={(itemIds) => updateRequest({ itemIds, step: "photos" })}
              />
            </AnswerCard>
          )}
          {step === "photos" && (
            <>
              <Question>옮길 짐을 골라 주세요.</Question>
              <Answer onEdit={() => goTo("items")}>짐 {request.itemIds.length}개</Answer>
              <AnswerCard>
                <ItemPhotoUploader
                  itemIds={request.itemIds}
                  onSubmit={() => {
                    submitRequest();
                    router.push("/request/done");
                  }}
                />
              </AnswerCard>
            </>
          )}
        </div>
        <div ref={endRef} />
      </Screen>

      <Presence>
        {isDateOpen && (
          <DateTimeSheets
            date={request.date}
            time={request.time}
            onClose={() => setIsDateOpen(false)}
            onSubmit={(date, time) => {
              updateRequest({ date, time, step: "flexible" });
              setIsDateOpen(false);
            }}
          />
        )}
      </Presence>
    </>
  );
}

function Question({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[268px] animate-demo-rise rounded-demo-lg rounded-tl-sm bg-white px-demo-inset py-3.5 text-body shadow-demo-bubble">
      {children}
    </p>
  );
}

function Answer({ children, onEdit }: { children: ReactNode; onEdit?: () => void }) {
  return (
    <div className="flex animate-demo-rise flex-col items-end gap-[5px] self-end py-2">
      <p className="rounded-demo-lg rounded-tr-sm bg-demo-primary-strong px-demo-inset py-3.5 text-body text-white shadow-demo-bubble">
        {children}
      </p>
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="mr-1 cursor-pointer text-caption text-demo-caption underline"
        >
          변경
        </button>
      )}
    </div>
  );
}

interface AnswerCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

function AnswerCard({ title, children, className = "" }: AnswerCardProps) {
  return (
    <section
      className={`flex w-[268px] animate-demo-rise flex-col rounded-demo-lg rounded-tl-demo-xs bg-white px-demo-inset pt-3.5 pb-4 text-body shadow-demo-bubble ${className}`}
    >
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

interface OptionButtonProps {
  name: string;
  description?: string;
  onClick: () => void;
}

function OptionButton({ name, description, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex cursor-pointer items-center gap-2 rounded-lg border border-demo-line-strong pr-3 pl-[15px] text-left ${description ? "py-[11px]" : "py-[9px]"}`}
    >
      <span className="flex-1">
        <span className="block text-body">{name}</span>
        {description && (
          <span className="mt-px block text-caption text-demo-description">{description}</span>
        )}
      </span>
      <Icon name="next" size={18} />
    </button>
  );
}
