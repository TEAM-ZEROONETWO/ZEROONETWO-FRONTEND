import type { Metadata } from "next";

import { BookingsScreen } from "@/features/demo/screens/bookings-screen";

export const metadata: Metadata = { title: "예약 일정" };

export default function Page() {
  return <BookingsScreen />;
}
