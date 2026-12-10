export type AgentId = "brain" | "harness" | "vision" | "navigation" | "action" | "memory";
export type Responsibility = "dispatch" | "coordinate" | "gate" | "recover";
export type StageId =
  | "dispatch"
  | "execute"
  | "report"
  | "success"
  | "return"
  | "missing"
  | "continue"
  | "observe"
  | "request"
  | "child"
  | "childReturn"
  | "resume"
  | "fault"
  | "recover"
  | "exhausted"
  | "escalate";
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
  peer: "Vision" | "Navigation" | "Action";
  goal: string;
  criteria: [string, string];
  authority: string;
  assistance: string;
  result: string;
  messages: Partial<Record<StageId, string>>;
};
export const contractExamples: ContractExample[] = [
  {
    id: "identify",
    label: "Identify",
    owner: "Vision",
    peer: "Navigation",
    goal: "Identify the blue-marked bottle.",
    criteria: ["Blue marker confirmed", "Location grounded"],
    authority:
      "Inspect and photograph; request a viewpoint change. Do not manipulate either bottle.",
    assistance: "Move to a clear viewpoint.",
    result: "Identity & location",
    messages: {
      execute: "Vision inspects the bottle’s marker and its support surface within K.",
      report:
        "Vision submits the blue-marker observation and the bottle’s location. Harness checks the evidence against K.",
      missing:
        "A bottle silhouette is visible, but its marker is occluded. Its identity is still unconfirmed.",
      observe:
        "A new viewpoint reveals the marker. Vision checks identity before reporting the location.",
      request:
        "Vision requests a clear viewpoint from Navigation through Harness; the inspection contract stays with Vision.",
      resume:
        "Vision resumes inspection from the returned viewpoint. Brain has not started another planning round.",
      fault: "The camera observation fails. Vision reports the fault under the same contract.",
    },
  },
  {
    id: "carry",
    label: "Carry",
    owner: "Navigation",
    peer: "Action",
    goal: "Carry the bottle to the coffee table.",
    criteria: ["At the coffee table", "Bottle remains held"],
    authority:
      "Navigate while holding; request grasp stabilization. Leave the orange-marked bottle untouched.",
    assistance: "Stabilize the held bottle.",
    result: "Arrival & held state",
    messages: {
      execute:
        "Navigation moves toward the coffee table while tracking the held bottle and the remaining budget.",
      report:
        "Navigation reports arrival and continued grasp. Harness checks both; arrival alone is not enough.",
      missing:
        "The robot reached the table, but the report does not establish that the bottle is still held.",
      observe: "Navigation obtains the current grasp state before completing the handoff.",
      request: "Navigation asks Action to stabilize the grasp before continuing the route.",
      resume:
        "Navigation resumes with the returned grasp state. Brain has not started another planning round.",
      fault: "The route is blocked. Navigation reports the obstruction and the held-object state.",
    },
  },
  {
    id: "place",
    label: "Place",
    owner: "Action",
    peer: "Vision",
    goal: "Place the blue-marked bottle.",
    criteria: ["Released & stably supported", "Orange bottle untouched"],
    authority:
      "Place and release on the coffee table; request visual inspection. Do not move the orange-marked bottle.",
    assistance: "Inspect support after release.",
    result: "Stable placement & preservation",
    messages: {
      execute: "Action lowers the bottle onto the coffee table and opens the gripper within K.",
      report:
        "Action reports release, stable support and the protected bottle’s state. Harness checks them against K and live state.",
      missing:
        "The bottle is over the table, but the gripper still holds it. The placement condition is not met.",
      observe: "Action releases the bottle, withdraws the gripper and gathers support evidence.",
      request: "Action requests a post-release inspection from Vision through Harness.",
      resume:
        "Action resumes with Vision’s observation and checks it alongside the physical state. Brain has not started another planning round.",
      fault: "The placement motion fails. Action reports the fault and the current grasp state.",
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
  missing: {
    title: "The evidence is incomplete",
    message: "",
    from: "{owner}",
    to: "Harness",
    responsibility: "gate",
  },
  continue: {
    title: "Keep the contract open",
    message:
      "With an acceptance condition unmet and budget remaining, Harness returns Continue to {owner} under the same K.",
    from: "Harness",
    to: "{owner}",
    responsibility: "gate",
  },
  observe: {
    title: "Gather the missing evidence",
    message: "",
    from: "Harness",
    to: "{owner}",
  },
  request: {
    title: "Request assistance",
    message: "",
    from: "{owner}",
    to: "Harness",
    responsibility: "coordinate",
  },
  child: {
    title: "Nest a child contract",
    message:
      "Harness checks permission, capability, call-chain acyclicity and budget, then suspends {owner} and dispatches a child contract to {peer}.",
    from: "Harness",
    to: "{peer}",
    responsibility: "coordinate",
  },
  childReturn: {
    title: "Bring the peer’s evidence back",
    message:
      "Harness checks {peer}’s report against the child contract and returns the evidence to {owner}’s working context.",
    from: "{peer}",
    to: "Harness",
    responsibility: "gate",
  },
  resume: {
    title: "Resume the original responsibility",
    message: "",
    from: "Harness",
    to: "{owner}",
    responsibility: "coordinate",
  },
  fault: {
    title: "Report a recoverable fault",
    message: "",
    from: "{owner}",
    to: "Harness",
    responsibility: "recover",
  },
  recover: {
    title: "Retry within the boundary",
    message:
      "Harness checks the retry allowance and resumes {owner} within the original goal and authorization.",
    from: "Harness",
    to: "{owner}",
    responsibility: "recover",
  },
  exhausted: {
    title: "The retry allowance runs out",
    message:
      "The task remains unresolved and no retry allowance remains. Harness ends the delegation under K’s exit conditions.",
    from: "{owner}",
    to: "Harness",
    responsibility: "recover",
  },
  escalate: {
    title: "Return the unresolved task to Brain",
    message:
      "Harness returns failure with the accumulated evidence and current state. Brain decides whether and how to replan.",
    from: "Harness",
    to: "Brain",
    responsibility: "recover",
  },
};
export function getContractStage(id: StageId, example: ContractExample): Stage {
  const stage = stages[id];
  const message = example.messages[id] ?? stage.message;
  const resolve = (text: string) =>
    text.replaceAll("{owner}", example.owner).replaceAll("{peer}", example.peer);
  return {
    ...stage,
    from: resolve(stage.from),
    to: resolve(stage.to),
    message: resolve(message),
  };
}
export const scenarios: {
  id: string;
  label: string;
  steps: StageId[];
}[] = [
  {
    id: "complete",
    label: "Complete",
    steps: ["dispatch", "execute", "report", "success", "return"],
  },
  {
    id: "evidence",
    label: "Missing evidence",
    steps: ["dispatch", "missing", "continue", "observe", "report", "success", "return"],
  },
  {
    id: "assist",
    label: "Ask a peer",
    steps: ["dispatch", "request", "child", "childReturn", "resume", "report", "success", "return"],
  },
  {
    id: "recovery",
    label: "Recover & escalate",
    steps: ["dispatch", "fault", "recover", "exhausted", "escalate"],
  },
];
