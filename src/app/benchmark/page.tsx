import type { Metadata } from "next";
import { Benchmark } from "@/components/benchmark";
export const metadata: Metadata = { title: "Benchmark" };
export default function Page() {
  return <Benchmark />;
}
