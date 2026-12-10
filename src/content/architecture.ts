export type AgentId = "brain" | "harness" | "vision" | "navigation" | "action" | "memory";
export type Responsibility = "dispatch" | "coordinate" | "gate" | "recover";
export const completeSteps = ["dispatch", "execute", "report", "success", "return"] as const;
export type StageId = (typeof completeSteps)[number];
export type BottleTask = "identify" | "carry" | "place";
type Stage = {
  title: string;
  message: string;
  from: string;
  to: string;
  responsibility?: Responsibility;
};
export type ContractExample = {
  id: BottleTask;
  label: string;
  owner: "Vision" | "Navigation" | "Action";
  goal: string;
  criteria: [string, string];
  authority: string;
  result: string;
  messages: Partial<Record<StageId, string>>;
};
export const contractExamples: ContractExample[] = [
  {
    id: "identify",
    label: "Identify",
    owner: "Vision",
    goal: "Identify the blue-marked bottle.",
    criteria: ["Blue marker confirmed", "Location grounded"],
    authority:
      "Inspect and photograph; request a viewpoint change. Do not manipulate either bottle.",
    result: "Identity & location",
    messages: {
      execute: "Vision inspects the bottle’s marker and its support surface within K.",
      report:
        "Vision submits the blue-marker observation and the bottle’s location. Harness checks the evidence against K.",
    },
  },
  {
    id: "carry",
    label: "Carry",
    owner: "Navigation",
    goal: "Carry the bottle to the coffee table.",
    criteria: ["At the coffee table", "Bottle remains held"],
    authority:
      "Navigate while holding; request grasp stabilization. Leave the orange-marked bottle untouched.",
    result: "Arrival & held state",
    messages: {
      execute:
        "Navigation moves toward the coffee table while tracking the held bottle and the remaining budget.",
      report:
        "Navigation reports arrival and continued grasp. Harness checks both; arrival alone is not enough.",
    },
  },
  {
    id: "place",
    label: "Place",
    owner: "Action",
    goal: "Place the blue-marked bottle.",
    criteria: ["Released & stably supported", "Orange bottle untouched"],
    authority:
      "Place and release on the coffee table; request visual inspection. Do not move the orange-marked bottle.",
    result: "Stable placement & preservation",
    messages: {
      execute: "Action lowers the bottle onto the coffee table and opens the gripper within K.",
      report:
        "Action reports release, stable support and the protected bottle’s state. Harness checks them against K and live state.",
    },
  },
];
export const responsibilities: {
  id: Responsibility;
  label: string;
}[] = [
  { id: "dispatch", label: "Contract dispatch" },
  { id: "coordinate", label: "Cross-capability coordination" },
  { id: "gate", label: "Evidence gating" },
  { id: "recover", label: "Recovery & escalation" },
];
export const stages: Record<StageId, Stage> = {
  dispatch: {
    title: "Bind the subtask to a contract",
    message:
      "Brain proposes the subtask. Harness binds its acceptance conditions, authorized capabilities and budget into K for {owner}.",
    from: "Brain",
    to: "Harness → {owner}",
    responsibility: "dispatch",
  },
  execute: {
    title: "Act within the contract",
    message: "",
    from: "Harness",
    to: "{owner}",
  },
  report: {
    title: "Report the step, with evidence",
    message: "",
    from: "{owner}",
    to: "Harness",
    responsibility: "gate",
  },
  success: {
    title: "The evidence meets the contract",
    message:
      "Harness checks the report against K, accumulated evidence and live physical state. Both acceptance conditions pass.",
    from: "Harness",
    to: "{owner}",
    responsibility: "gate",
  },
  return: {
    title: "Close the delegation",
    message:
      "Harness closes K and returns the verified outcome and updated state to Brain for the next decision.",
    from: "Harness",
    to: "Brain",
    responsibility: "gate",
  },
};
export function getContractStage(id: StageId, example: ContractExample): Stage {
  const stage = stages[id];
  const message = example.messages[id] ?? stage.message;
  const resolve = (text: string) => text.replaceAll("{owner}", example.owner);
  return {
    ...stage,
    from: resolve(stage.from),
    to: resolve(stage.to),
    message: resolve(message),
  };
}
