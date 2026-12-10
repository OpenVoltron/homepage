export const methods: Record<string, { en: string; zh: string; color: string }> = {
  full_voltron: { en: "Full Voltron", zh: "Full Voltron", color: "rust" },
  fixed_workflow: { en: "Fixed workflow", zh: "固定工作流", color: "ochre" },
  central_invocation: { en: "Central invocation", zh: "中央调用", color: "olive" },
  react_style: { en: "ReAct-style", zh: "ReAct-style", color: "blue" },
  central_feedback_planner: { en: "ReAct-style", zh: "ReAct-style", color: "blue" },
};

export const searchConditions = [
  { id: "overall", en: "All T1", zh: "全部 T1" },
  { id: "T1-A-K", en: "Kitchen", zh: "厨房" },
  { id: "T1-A-L", en: "Living room", zh: "客厅" },
  { id: "T1-A-OOD", en: "Unfamiliar scene", zh: "陌生场景" },
  { id: "T1-B-1", en: "1 room", zh: "1 个房间" },
  { id: "T1-B-2", en: "2 rooms", zh: "2 个房间" },
  { id: "T1-B-4", en: "4 rooms", zh: "4 个房间" },
];

export const robotConditions = [
  { id: "overall", en: "All scenarios", zh: "全部场景" },
  { id: "T1-R1", en: "Target search", zh: "目标搜索" },
  { id: "T2-N1", en: "State-conditioned task", zh: "状态条件任务" },
  { id: "T2-N2", en: "Conditional transport", zh: "条件搬运" },
  { id: "T4L-N2", en: "Visual occlusion", zh: "视觉遮挡" },
  { id: "T4U-W1", en: "Task update", zh: "任务更新" },
];
