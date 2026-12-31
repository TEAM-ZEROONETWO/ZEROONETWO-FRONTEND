"use client";

import { useState } from "react";

import { BottomSheet } from "./bottom-sheet";
import { Button } from "./button";
import { Icon } from "./icon";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/** "2026-12-15" → "2026.12.15" 또는 "2026.12.15 (화)" */
export function formatDate(date: string, withWeekday = false) {
  const [year, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];
  return `${date.replaceAll("-", ".")}${withWeekday ? ` (${weekday})` : ""}`;
}

interface DateTimeSheetsProps {
  date: string;
  time: string;
  onClose: () => void;
  onSubmit: (date: string, time: string) => void;
}

/** 날짜를 고르면 이어서 시간을 고른다. */
export function DateTimeSheets({ onClose, onSubmit, ...initial }: DateTimeSheetsProps) {
  const [step, setStep] = useState<"date" | "time">("date");
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);

  if (step === "date") {
    return (
      <BottomSheet title="날짜 선택" onClose={onClose}>
        <Calendar
          selected={date}
          onSelect={(selected) => {
            setDate(selected);
            setStep("time");
          }}
        />
      </BottomSheet>
    );
  }

  return (
    <BottomSheet title="시간 선택" onClose={onClose}>
      <div className="px-demo-inset pb-9">
        {["오전", "오후"].map((period) => (
          <section key={period} className="flex flex-col gap-2 pt-4.5">
            <h3 className="text-caption text-demo-caption">{period}</h3>
            <div className="grid grid-cols-4 gap-2">
              {HOURS.map((hour) => {
                const value = `${period} ${hour}:00`;
                const isSelected = value === time;
                return (
                  <button
                    key={hour}
                    type="button"
                    aria-label={value}
                    aria-pressed={isSelected}
                    onClick={() => setTime(value)}
                    className={`h-9.5 cursor-pointer rounded-md border text-body ${isSelected ? "border-demo-primary bg-demo-primary-soft font-medium text-demo-primary" : "border-demo-line-strong"}`}
                  >
                    {hour}:00
                  </button>
                );
              })}
            </div>
          </section>
        ))}
        <p className="mt-5 mb-6 flex items-center gap-2 rounded-lg bg-demo-surface px-4 py-3 text-caption">
          <Icon name="info" size={18} />
          대략적인 시간이면 돼요. 나중에 업체와 다시 맞출 수 있어요.
        </p>
        <div className="flex gap-[11px]">
          <Button variant="gray" size="lg" onClick={() => setStep("date")} className="w-[98px]">
            이전
          </Button>
          <Button size="lg" onClick={() => onSubmit(date, time)} className="flex-1">
            {formatDate(date)} {time}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}

function Calendar({ selected, onSelect }: { selected: string; onSelect: (date: string) => void }) {
  const [selectedYear, selectedMonth] = selected.split("-").map(Number);
  const [shown, setShown] = useState({ year: selectedYear, month: selectedMonth });

  const firstWeekday = new Date(shown.year, shown.month - 1, 1).getDay();
  const dayCount = new Date(shown.year, shown.month, 0).getDate();
  const moveMonth = (amount: number) => {
    const moved = new Date(shown.year, shown.month - 1 + amount, 1);
    setShown({ year: moved.getFullYear(), month: moved.getMonth() + 1 });
  };

  return (
    <div className="px-demo-inset pb-9">
      <div className="flex items-center justify-center gap-4.5 pt-6 pb-4">
        <button
          type="button"
          aria-label="이전 달"
          onClick={() => moveMonth(-1)}
          className="cursor-pointer"
        >
          <Icon name="back" size={22} />
        </button>
        <h3 className="text-title">
          {shown.year}년 {shown.month}월
        </h3>
        <button
          type="button"
          aria-label="다음 달"
          onClick={() => moveMonth(1)}
          className="cursor-pointer"
        >
          <Icon name="next" size={22} />
        </button>
      </div>
      <div className="grid grid-cols-7 pb-[13px] text-center text-caption text-demo-caption">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-4.5">
        {Array.from({ length: dayCount }, (_, index) => {
          const day = index + 1;
          const date = [shown.year, shown.month, day]
            .map((part) => String(part).padStart(2, "0"))
            .join("-");
          const isSelected = date === selected;
          return (
            <button
              key={date}
              type="button"
              aria-label={`${shown.month}월 ${day}일`}
              aria-pressed={isSelected}
              onClick={() => onSelect(date)}
              style={day === 1 ? { gridColumnStart: firstWeekday + 1 } : undefined}
              className={`mx-auto size-10.5 cursor-pointer rounded-full text-title ${isSelected ? "bg-demo-primary text-white" : ""}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
