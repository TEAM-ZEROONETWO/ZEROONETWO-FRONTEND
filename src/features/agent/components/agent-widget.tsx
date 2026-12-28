"use client";

import { useState } from "react";

import { SERVICE_NAME } from "@/lib/constants";

export function AgentWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed right-6 bottom-6 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          aria-label={`${SERVICE_NAME} 대화창`}
          className="h-96 w-80 rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
        >
          <h2 className="font-bold">{SERVICE_NAME}</h2>
          <p className="mt-2 text-gray-600">대화창이 들어갈 자리입니다.</p>
        </section>
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer rounded-full bg-gray-900 px-5 py-3 text-white shadow-lg"
      >
        {isOpen ? "닫기" : "문의하기"}
      </button>
    </div>
  );
}
