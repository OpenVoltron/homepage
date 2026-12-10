export const methods: Record<
  string,
  {
    label: string;
    color: string;
  }
> = {
  full_voltron: { label: "Full Voltron", color: "rust" },
  fixed_workflow: { label: "Fixed workflow", color: "ochre" },
  central_invocation: { label: "Central invocation", color: "olive" },
  react_style: { label: "ReAct-style", color: "blue" },
  central_feedback_planner: { label: "ReAct-style", color: "blue" },
};
export const searchConditions = [
  { id: "overall", label: "All T1" },
  { id: "T1-A-K", label: "Kitchen" },
  { id: "T1-A-L", label: "Living room" },
  { id: "T1-A-OOD", label: "Unfamiliar scene" },
  { id: "T1-B-1", label: "1 room" },
  { id: "T1-B-2", label: "2 rooms" },
  { id: "T1-B-4", label: "4 rooms" },
];
export const robotConditions = [
  { id: "overall", label: "All scenarios" },
  { id: "T1-R1", label: "Target search" },
  { id: "T2-N1", label: "State-conditioned task" },
  { id: "T2-N2", label: "Conditional transport" },
  { id: "T4L-N2", label: "Visual occlusion" },
  { id: "T4U-W1", label: "Task update" },
];
