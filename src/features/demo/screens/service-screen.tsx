import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { NeighborReviewShelf } from "@/features/demo/components/neighbor-review-shelf";
import { Photo } from "@/features/demo/components/photo";
import { Divider, FixedFooter, Screen } from "@/features/demo/components/screen";
import { ServiceRequestButton } from "@/features/demo/components/service-request-button";
import { ServiceShelf } from "@/features/demo/components/service-shelf";
import { RECOMMENDED_SERVICES, type Service } from "@/features/demo/data/services";

export function ServiceScreen({ service }: { service: Service }) {
  return (
    <Screen
      header={<SubHeader title={service.name} />}
      footer={
        <FixedFooter className="border-t border-demo-line pt-3">
          <ServiceRequestButton service={service} />
        </FixedFooter>
      }
    >
      <Photo src={service.photo} alt="" width={480} height={320} className="h-[250px] w-full" />
      <section className="flex flex-col gap-1 px-4 pt-5 pb-7">
        <h2 className="text-headline">{service.name}</h2>
        <p className="text-body text-demo-caption">{service.description}</p>
        <p className="pt-3 text-body">{service.intro}</p>
      </section>
      <Divider />

      <section className="flex flex-col gap-3.5 px-4 pt-6 pb-7">
        <h3 className="text-title">이런 걸 해 드려요</h3>
        <ul className="flex flex-col gap-3">
          {service.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-body">
              <Icon name="check" size={18} className="text-demo-primary" />
              {point}
            </li>
          ))}
        </ul>
      </section>
      <Divider />

      <NeighborReviewShelf kind="services" />
      <Divider />

      <ServiceShelf
        title="함께 많이 찾는 서비스"
        services={RECOMMENDED_SERVICES.filter((other) => other.id !== service.id)}
      />
    </Screen>
  );
}
