import { SERVICE_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl font-bold">{SERVICE_NAME}</h1>
    </main>
  );
}
