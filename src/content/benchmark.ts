export const tasks = [
  {
    id: "T1",
    title: { en: "Search under uncertainty", zh: "不确定目标搜索" },
    prompt: {
      en: "Find the target. Show where it is — or which places you searched.",
      zh: "找到目标，报告它的位置；若未找到，说明搜索过哪些区域。",
    },
    description: {
      en: "A target may be in a known room, an unfamiliar scene, or absent. Navigation and Vision coordinate viewpoints, identify the target and collect evidence for the final report.",
      zh: "目标可能位于已知房间、陌生场景，也可能不存在。Navigation 与 Vision 协调视角、确认目标，并为最终报告收集证据。",
    },
    color: "blue",
  },
  {
    id: "T2",
    title: { en: "Act on the observed state", zh: "依据状态行动" },
    prompt: {
      en: "Inspect the scene. Act only when the observed state calls for it.",
      zh: "先观察现场，再根据实际状态决定是否操作。",
    },
    description: {
      en: "The robot checks a live condition, chooses the appropriate branch and verifies the result. Tasks include state checks and conditional transport.",
      zh: "机器人检查实时条件、选择对应分支并验证结果。任务涵盖状态检查与条件搬运。",
    },
    color: "olive",
  },
  {
    id: "T3",
    title: { en: "Connect information to action", zh: "将信息连接到行动" },
    prompt: {
      en: "Read the instruction, check its constraints, then deliver to the right place.",
      zh: "读取指令、检查约束，再将物品送到正确位置。",
    },
    description: {
      en: "Visual conditions, local files or web information determine the destination and constraints. The robot executes valid requests and stops when requirements are invalid or conflicting.",
      zh: "视觉条件、本地文件或网页信息决定目的地与任务约束。机器人执行有效请求，在要求无效或冲突时停止。",
    },
    color: "rust",
  },
  {
    id: "T4",
    title: { en: "Adapt while the world changes", zh: "在变化中调整" },
    prompt: {
      en: "The view is blocked, or the user changes the task. Keep the plan current.",
      zh: "视野受到遮挡，或用户改变了任务。及时调整行动。",
    },
    description: {
      en: "Runtime disturbances test local recovery and cross-capability assistance. Updated user or digital constraints test global replanning and cancellation of obsolete actions.",
      zh: "运行中的干扰检验局部恢复与跨能力协助。用户或数字约束更新则检验全局重规划，以及对过时行动的取消。",
    },
    color: "ochre",
  },
  {
    id: "T5",
    title: { en: "Bring experience forward", zh: "让经验延续" },
    prompt: {
      en: "Use what you learned before. Recheck what has changed.",
      zh: "使用过去学到的经验，重新核验已经变化的条件。",
    },
    description: {
      en: "Multi-episode sequences examine how prior objects, episodes, skills and causal knowledge inform future tasks, and how outdated experience is revised.",
      zh: "跨回合任务序列考察已有对象知识、情景、技能与因果经验如何参与后续任务，以及过时经验如何被修订。",
    },
    color: "blue",
  },
] as const;
