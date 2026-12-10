export const tasks = [
  {
    id: "T1",
    title: "Search under uncertainty",
    prompt: "Find the target. Show where it is — or which places you searched.",
    description:
      "A target may be in a known room, an unfamiliar scene, or absent. Navigation and Vision coordinate viewpoints, identify the target and collect evidence for the final report.",
    color: "blue",
  },
  {
    id: "T2",
    title: "Act on the observed state",
    prompt: "Inspect the scene. Act only when the observed state calls for it.",
    description:
      "The robot checks a live condition, chooses the appropriate branch and verifies the result. Tasks include state checks and conditional transport.",
    color: "olive",
  },
  {
    id: "T3",
    title: "Connect information to action",
    prompt: "Read the instruction, check its constraints, then deliver to the right place.",
    description:
      "Visual conditions, local files or web information determine the destination and constraints. The robot executes valid requests and stops when requirements are invalid or conflicting.",
    color: "rust",
  },
  {
    id: "T4",
    title: "Adapt while the world changes",
    prompt: "The view is blocked, or the user changes the task. Keep the plan current.",
    description:
      "Runtime disturbances test local recovery and cross-capability assistance. Updated user or digital constraints test global replanning and cancellation of obsolete actions.",
    color: "ochre",
  },
  {
    id: "T5",
    title: "Bring experience forward",
    prompt: "Use what you learned before. Recheck what has changed.",
    description:
      "Multi-episode sequences examine how prior objects, episodes, skills and causal knowledge inform future tasks, and how outdated experience is revised.",
    color: "blue",
  },
] as const;
