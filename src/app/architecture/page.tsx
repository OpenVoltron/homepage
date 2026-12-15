import type { Metadata } from "next";
import { Architecture } from "@/components/architecture";
export const metadata: Metadata = { title: "Architecture" };
export default function Page() {
  return <Architecture />;
}
