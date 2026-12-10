import type { Bilingual } from "@/lib/site";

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
  title: Bilingual;
  message: Bilingual;
  from: string;
  to: string;
  responsibility?: Responsibility;
};

export type ContractExample = {
  id: BottleTask;
  label: Bilingual;
  owner: "Vision" | "Navigation" | "Action";
  peer: "Vision" | "Navigation" | "Action";
  goal: Bilingual;
  criteria: [Bilingual, Bilingual];
  authority: Bilingual;
  assistance: Bilingual;
  result: Bilingual;
  messages: Partial<Record<StageId, Bilingual>>;
};

export const contractExamples: ContractExample[] = [
  {
    id: "identify",
    label: { en: "Identify", zh: "辨识" },
    owner: "Vision",
    peer: "Navigation",
    goal: { en: "Identify the blue-marked bottle.", zh: "辨识蓝色标记瓶。" },
    criteria: [
      { en: "Blue marker confirmed", zh: "确认蓝色标记" },
      { en: "Location grounded", zh: "确定瓶子位置" },
    ],
    authority: {
      en: "Inspect and photograph; request a viewpoint change. Do not manipulate either bottle.",
      zh: "观察、拍照，并请求调整视点；不操作两个瓶子。",
    },
    assistance: { en: "Move to a clear viewpoint.", zh: "移动到无遮挡的视点。" },
    result: { en: "Identity & location", zh: "身份与位置" },
    messages: {
      execute: {
        en: "Vision inspects the bottle’s marker and its support surface within K.",
        zh: "Vision 在契约 K 内检查瓶身标记与支撑面。",
      },
      report: {
        en: "Vision submits the blue-marker observation and the bottle’s location. Harness checks the evidence against K.",
        zh: "Vision 汇报蓝色标记的观察证据与瓶子位置，Harness 对照契约 K 核验。",
      },
      missing: {
        en: "A bottle silhouette is visible, but its marker is occluded. Its identity is still unconfirmed.",
        zh: "看到了瓶子轮廓，但标记被遮挡，身份仍未确认。",
      },
      observe: {
        en: "A new viewpoint reveals the marker. Vision checks identity before reporting the location.",
        zh: "新视点露出瓶身标记，Vision 确认身份后再汇报位置。",
      },
      request: {
        en: "Vision requests a clear viewpoint from Navigation through Harness; the inspection contract stays with Vision.",
        zh: "Vision 通过 Harness 请求 Navigation 调整视点，辨识契约仍由 Vision 负责。",
      },
      resume: {
        en: "Vision resumes inspection from the returned viewpoint. Brain has not started another planning round.",
        zh: "Vision 在返回的新视点继续辨识，Brain 没有开启新一轮规划。",
      },
      fault: {
        en: "The camera observation fails. Vision reports the fault under the same contract.",
        zh: "相机观察失败，Vision 通过同一契约汇报故障。",
      },
    },
  },
  {
    id: "carry",
    label: { en: "Carry", zh: "搬运" },
    owner: "Navigation",
    peer: "Action",
    goal: { en: "Carry the bottle to the coffee table.", zh: "将瓶子搬运到茶几前。" },
    criteria: [
      { en: "At the coffee table", zh: "到达茶几前" },
      { en: "Bottle remains held", zh: "保持持瓶状态" },
    ],
    authority: {
      en: "Navigate while holding; request grasp stabilization. Leave the orange-marked bottle untouched.",
      zh: "持瓶导航，并请求稳定抓持；不触碰橙色标记瓶。",
    },
    assistance: { en: "Stabilize the held bottle.", zh: "稳定当前抓持。" },
    result: { en: "Arrival & held state", zh: "到达状态与抓持状态" },
    messages: {
      execute: {
        en: "Navigation moves toward the coffee table while tracking the held bottle and the remaining budget.",
        zh: "Navigation 向茶几移动，同时检查持瓶状态与剩余预算。",
      },
      report: {
        en: "Navigation reports arrival and continued grasp. Harness checks both; arrival alone is not enough.",
        zh: "Navigation 汇报到达与持续抓持的证据，Harness 同时核验两项条件。",
      },
      missing: {
        en: "The robot reached the table, but the report does not establish that the bottle is still held.",
        zh: "机器人已到达茶几，但汇报尚未证明瓶子仍被持有。",
      },
      observe: {
        en: "Navigation obtains the current grasp state before completing the handoff.",
        zh: "Navigation 补充当前抓持状态后，再完成交接。",
      },
      request: {
        en: "Navigation asks Action to stabilize the grasp before continuing the route.",
        zh: "Navigation 请求 Action 稳定抓持，再继续搬运。",
      },
      resume: {
        en: "Navigation resumes with the returned grasp state. Brain has not started another planning round.",
        zh: "Navigation 根据返回的抓持状态继续导航，Brain 没有开启新一轮规划。",
      },
      fault: {
        en: "The route is blocked. Navigation reports the obstruction and the held-object state.",
        zh: "路线受阻，Navigation 汇报障碍与持物状态。",
      },
    },
  },
  {
    id: "place",
    label: { en: "Place", zh: "放置" },
    owner: "Action",
    peer: "Vision",
    goal: { en: "Place the blue-marked bottle.", zh: "放下蓝色标记瓶。" },
    criteria: [
      { en: "Released & stably supported", zh: "释放后稳定支撑" },
      { en: "Orange bottle untouched", zh: "橙色瓶保持原位" },
    ],
    authority: {
      en: "Place and release on the coffee table; request visual inspection. Do not move the orange-marked bottle.",
      zh: "在茶几上放置、释放，并请求视觉检查；不移动橙色标记瓶。",
    },
    assistance: { en: "Inspect support after release.", zh: "检查释放后的支撑状态。" },
    result: { en: "Stable placement & preservation", zh: "稳定放置与对象保全" },
    messages: {
      execute: {
        en: "Action lowers the bottle onto the coffee table and opens the gripper within K.",
        zh: "Action 在契约 K 内将瓶子放向茶几，随后打开夹爪。",
      },
      report: {
        en: "Action reports release, stable support and the protected bottle’s state. Harness checks them against K and live state.",
        zh: "Action 汇报释放、稳定支撑与保护对象状态，Harness 对照契约 K 和实时状态核验。",
      },
      missing: {
        en: "The bottle is over the table, but the gripper still holds it. The placement condition is not met.",
        zh: "瓶子已位于茶几上方，但夹爪仍在持有，尚未满足放置条件。",
      },
      observe: {
        en: "Action releases the bottle, withdraws the gripper and gathers support evidence.",
        zh: "Action 释放瓶子、撤回夹爪，并补充支撑证据。",
      },
      request: {
        en: "Action requests a post-release inspection from Vision through Harness.",
        zh: "Action 通过 Harness 请求 Vision 检查释放后的状态。",
      },
      resume: {
        en: "Action resumes with Vision’s observation and checks it alongside the physical state. Brain has not started another planning round.",
        zh: "Action 获取 Vision 的观察后继续执行，并结合物理状态检查；Brain 没有开启新一轮规划。",
      },
      fault: {
        en: "The placement motion fails. Action reports the fault and the current grasp state.",
        zh: "放置动作失败，Action 汇报故障与当前抓持状态。",
      },
    },
  },
];

export const responsibilities: { id: Responsibility; label: Bilingual }[] = [
  { id: "dispatch", label: { en: "Contract dispatch", zh: "契约分派" } },
  { id: "coordinate", label: { en: "Cross-capability coordination", zh: "跨能力协同" } },
  { id: "gate", label: { en: "Evidence gating", zh: "证据门控" } },
  { id: "recover", label: { en: "Recovery & escalation", zh: "恢复与升级" } },
];

export const stages: Record<StageId, Stage> = {
  dispatch: {
    title: { en: "Bind the subtask to a contract", zh: "将子任务绑定为契约" },
    message: {
      en: "Brain proposes the subtask. Harness binds its acceptance conditions, authorized capabilities and budget into K for {owner}.",
      zh: "Brain 提出子任务，Harness 将验收条件、授权能力与预算绑定为契约 K，交给 {owner}。",
    },
    from: "Brain",
    to: "Harness → {owner}",
    responsibility: "dispatch",
  },
  execute: {
    title: { en: "Act within the contract", zh: "在契约内自主执行" },
    message: { en: "", zh: "" },
    from: "Harness",
    to: "{owner}",
  },
  report: {
    title: { en: "Report the step, with evidence", zh: "逐步汇报，附上证据" },
    message: { en: "", zh: "" },
    from: "{owner}",
    to: "Harness",
    responsibility: "gate",
  },
  success: {
    title: { en: "The evidence meets the contract", zh: "证据满足契约" },
    message: {
      en: "Harness checks the report against K, accumulated evidence and live physical state. Both acceptance conditions pass.",
      zh: "Harness 对照契约 K、累积证据和实时物理状态核验汇报，两项验收条件均通过。",
    },
    from: "Harness",
    to: "{owner}",
    responsibility: "gate",
  },
  return: {
    title: { en: "Close the delegation", zh: "结束委派，交回结果" },
    message: {
      en: "Harness closes K and returns the verified outcome and updated state to Brain for the next decision.",
      zh: "Harness 关闭契约 K，将核验结果与更新后的状态交回 Brain，供下一步决策。",
    },
    from: "Harness",
    to: "Brain",
    responsibility: "gate",
  },
  missing: {
    title: { en: "The evidence is incomplete", zh: "证据尚未完整" },
    message: { en: "", zh: "" },
    from: "{owner}",
    to: "Harness",
    responsibility: "gate",
  },
  continue: {
    title: { en: "Keep the contract open", zh: "契约保持进行中" },
    message: {
      en: "With an acceptance condition unmet and budget remaining, Harness returns Continue to {owner} under the same K.",
      zh: "验收条件尚未满足，预算仍有余量。Harness 保持原契约 K 进行中，将 Continue 返回 {owner}。",
    },
    from: "Harness",
    to: "{owner}",
    responsibility: "gate",
  },
  observe: {
    title: { en: "Gather the missing evidence", zh: "补齐缺失的证据" },
    message: { en: "", zh: "" },
    from: "Harness",
    to: "{owner}",
  },
  request: {
    title: { en: "Request assistance", zh: "请求协助" },
    message: { en: "", zh: "" },
    from: "{owner}",
    to: "Harness",
    responsibility: "coordinate",
  },
  child: {
    title: { en: "Nest a child contract", zh: "在主委派内创建子契约" },
    message: {
      en: "Harness checks permission, capability, call-chain acyclicity and budget, then suspends {owner} and dispatches a child contract to {peer}.",
      zh: "Harness 检查权限、能力域、调用链无环与预算后，暂停 {owner}，将子契约分派给 {peer}。",
    },
    from: "Harness",
    to: "{peer}",
    responsibility: "coordinate",
  },
  childReturn: {
    title: { en: "Bring the peer’s evidence back", zh: "将协助证据带回主委派" },
    message: {
      en: "Harness checks {peer}’s report against the child contract and returns the evidence to {owner}’s working context.",
      zh: "Harness 依据子契约核验 {peer} 的汇报，将证据返回 {owner} 的工作上下文。",
    },
    from: "{peer}",
    to: "Harness",
    responsibility: "gate",
  },
  resume: {
    title: { en: "Resume the original responsibility", zh: "恢复原 Agent 的执行" },
    message: { en: "", zh: "" },
    from: "Harness",
    to: "{owner}",
    responsibility: "coordinate",
  },
  fault: {
    title: { en: "Report a recoverable fault", zh: "汇报可恢复故障" },
    message: { en: "", zh: "" },
    from: "{owner}",
    to: "Harness",
    responsibility: "recover",
  },
  recover: {
    title: { en: "Retry within the boundary", zh: "在边界内恢复" },
    message: {
      en: "Harness checks the retry allowance and resumes {owner} within the original goal and authorization.",
      zh: "Harness 检查重试余量，在原目标与授权范围内恢复 {owner} 的执行。",
    },
    from: "Harness",
    to: "{owner}",
    responsibility: "recover",
  },
  exhausted: {
    title: { en: "The retry allowance runs out", zh: "重试预算耗尽" },
    message: {
      en: "The task remains unresolved and no retry allowance remains. Harness ends the delegation under K’s exit conditions.",
      zh: "任务仍未完成，重试余量已耗尽。Harness 依据契约 K 的退出条件终止委派。",
    },
    from: "{owner}",
    to: "Harness",
    responsibility: "recover",
  },
  escalate: {
    title: { en: "Return the unresolved task to Brain", zh: "将未解决的任务交回 Brain" },
    message: {
      en: "Harness returns failure with the accumulated evidence and current state. Brain decides whether and how to replan.",
      zh: "Harness 将失败结果、累积证据与当前状态交回 Brain，由 Brain 决定是否以及如何重新规划。",
    },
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
    message: { en: resolve(message.en), zh: resolve(message.zh) },
  };
}

export const scenarios: { id: string; label: Bilingual; steps: StageId[] }[] = [
  {
    id: "complete",
    label: { en: "Complete", zh: "完成任务" },
    steps: ["dispatch", "execute", "report", "success", "return"],
  },
  {
    id: "evidence",
    label: { en: "Missing evidence", zh: "证据不足" },
    steps: ["dispatch", "missing", "continue", "observe", "report", "success", "return"],
  },
  {
    id: "assist",
    label: { en: "Ask a peer", zh: "跨 Agent 协助" },
    steps: ["dispatch", "request", "child", "childReturn", "resume", "report", "success", "return"],
  },
  {
    id: "recovery",
    label: { en: "Recover & escalate", zh: "恢复与升级" },
    steps: ["dispatch", "fault", "recover", "exhausted", "escalate"],
  },
];
