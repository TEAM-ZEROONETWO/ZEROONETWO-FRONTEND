import Link from "next/link";

import type { Service } from "@/features/demo/data/services";

import { HorizontalScroll } from "./horizontal-scroll";
import { Photo } from "./photo";

export function ServiceShelf({ title, services }: { title: string; services: Service[] }) {
  return (
    <section className="flex flex-col gap-3.5 pt-8 pb-10">
      <h2 className="px-4 text-title">{title}</h2>
      <HorizontalScroll>
        <ul className="flex w-max gap-2 px-4">
          {services.map((service) => (
            <li key={service.id}>
              <Link href={`/services/${service.id}`} className="block">
                <Photo
                  src={service.photo}
                  alt=""
                  width={210}
                  height={141}
                  className="h-[141px] w-[210px]"
                />
                <h3 className="pt-2 text-title">{service.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </HorizontalScroll>
    </section>
  );
}
