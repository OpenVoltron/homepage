import type { Metadata } from "next";
import { Experiments } from "@/components/experiments";
export const metadata: Metadata = { title: "Experiments" };
export default function Page() {
  return <Experiments />;
}
