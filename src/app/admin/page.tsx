import { InquiryList } from "@/features/admin/components/inquiry-list";

export default function AdminPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">문의 관리</h1>
      <InquiryList />
    </>
  );
}
