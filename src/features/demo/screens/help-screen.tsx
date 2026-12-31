import { Accordion } from "@/features/demo/components/accordion";
import { SubHeader } from "@/features/demo/components/header";
import { Screen } from "@/features/demo/components/screen";

interface HelpScreenProps {
  title: string;
  items: { title: string; body: string; meta?: string }[];
}

/** 공지사항과 자주 묻는 질문이 함께 쓰는 화면 */
export function HelpScreen({ title, items }: HelpScreenProps) {
  return (
    <Screen header={<SubHeader title={title} backHref="/my" />} mainClassName="pb-10">
      <Accordion items={items} />
    </Screen>
  );
}
