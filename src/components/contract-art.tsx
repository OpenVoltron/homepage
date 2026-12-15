"use client";

import type { ContractExample, StageId } from "@/content/architecture";
import { BottleScene, BottleTarget } from "./bottle-scene";

export function ContractTarget({ example }: { example: ContractExample }) {
  return <BottleTarget task={example.id} />;
}

export function ContractStageArt({ stage, example }: { stage: StageId; example: ContractExample }) {
  return <BottleScene task={example.id} stage={stage} />;
}
