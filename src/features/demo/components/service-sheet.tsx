"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SERVICE_CATEGORIES, SERVICES } from "@/features/demo/data/services";
import { useDemoStore } from "@/features/demo/stores/demo-store";

import { BottomSheet } from "./bottom-sheet";
import { Icon } from "./icon";

interface ServiceSheetProps {
  initialCategoryId?: string;
  onClose: () => void;
}

export function ServiceSheet({ initialCategoryId = "moving", onClose }: ServiceSheetProps) {
  const router = useRouter();
  const startRequest = useDemoStore((state) => state.startRequest);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [keyword, setKeyword] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const section = list?.querySelector<HTMLElement>(`[data-category="${categoryId}"]`);
    if (list && section) list.scrollTop = section.offsetTop;
  }, [categoryId]);

  const search = keyword.trim();
  const categories = SERVICE_CATEGORIES.map((category) => ({
    ...category,
    groups: category.groups
      .map((group) => ({
        ...group,
        services: group.services.filter((service) => service.name.includes(search)),
      }))
      .filter((group) => group.services.length > 0),
  })).filter((category) => !search || category.groups.length > 0);

  const findDetail = (name: string) => SERVICES.find((service) => service.name === name);

  const selectService = (name: string, canRequest = false) => {
    // 닫지 않고 이동하면 뒤로 왔을 때 시트가 열린 채로 남는다.
    onClose();
    if (canRequest) {
      startRequest(name);
      router.push("/request");
      return;
    }
    const detail = findDetail(name);
    if (detail) router.push(`/services/${detail.id}`);
  };

  return (
    <BottomSheet title="어떤 서비스가 필요한가요?" onClose={onClose} className="h-[752px]">
      <div className="shrink-0 px-4 pt-4.5 pb-4">
        <label className="flex h-11.5 items-center gap-2.5 rounded-md border border-demo-line-strong px-4">
          <Icon name="search" size={22} />
          <input
            type="search"
            aria-label="서비스 검색"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="서비스 검색 (예: 이사, 에어컨, 도배)"
            className="min-w-0 flex-1 text-body outline-none placeholder:text-demo-caption"
          />
        </label>
      </div>
      <div className="flex min-h-0 flex-1">
        <ul className="w-[134px] shrink-0 px-2">
          {SERVICE_CATEGORIES.map((category) => (
            <li key={category.id}>
              <button
                type="button"
                aria-pressed={category.id === categoryId}
                onClick={() => setCategoryId(category.id)}
                className={`flex h-12.5 w-full cursor-pointer items-center rounded-lg pl-[11px] ${category.id === categoryId ? "bg-demo-title text-title text-white" : "text-body text-demo-description"}`}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
        <div
          ref={listRef}
          className="relative flex-1 scrollbar-none overflow-y-auto border-l border-demo-line pb-10"
        >
          {categories.length === 0 && (
            <p className="p-4 text-body text-demo-caption">찾는 서비스가 없어요</p>
          )}
          {categories.map((category) => (
            <section key={category.id} data-category={category.id}>
              <h3 className="flex h-12.5 items-center px-4 text-title">{category.name}</h3>
              {category.groups.length === 0 && (
                <p className="px-4 pb-4 text-body text-demo-caption">준비 중이에요</p>
              )}
              {category.groups.map((group) => (
                <div key={group.title}>
                  <h4 className="bg-demo-surface px-4 py-1.5 text-body font-medium">
                    {group.title}
                  </h4>
                  {group.services.map((service) => (
                    <button
                      key={service.name}
                      type="button"
                      disabled={!service.canRequest && !findDetail(service.name)}
                      onClick={() => selectService(service.name, service.canRequest)}
                      className={`flex w-full items-center justify-between px-4 text-left enabled:cursor-pointer ${service.description ? "h-[59px]" : "h-12.5"}`}
                    >
                      <span>
                        <span className="block text-body">{service.name}</span>
                        {service.description && (
                          <span className="block text-caption text-demo-caption">
                            {service.description}
                          </span>
                        )}
                      </span>
                      <Icon name="next" size={20} className="text-demo-caption" />
                    </button>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </BottomSheet>
  );
}
