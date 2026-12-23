export const memoryExamples = [
  { name: "Semantic", example: "Table B is in Room 0, near the wall." },
  {
    name: "Episodic",
    example: "A previous transfer reached Table B using the approach along the wall.",
  },
  {
    name: "Procedural",
    example: "Use the transport skill with the arm in its carry pose before moving the base.",
  },
  { name: "Causal", example: "An oblique view can reveal objects hidden behind the gripper." },
] as const;

export const replayRoles = [
  "Brain",
  "Harness",
  "Navigation",
  "Vision",
  "Action",
  "Memory",
] as const;

// Start times are cuts in the public edit, in frames at 30 fps.
export const transportChapters = [
  {
    frame: 0,
    title: "Inspect",
    owner: "Vision",
    check: "Two packs on Table A",
    detail: "Brain delegates the count. Vision finds two packs, so the task proceeds to transport.",
    roles: {
      Brain: "Chooses the transfer branch",
      Harness: "Checks the count",
      Vision: "Counts the packs",
      Memory: "Shares table context and the count",
    },
  },
  {
    frame: 120,
    title: "Grasp",
    owner: "Action",
    check: "Target pose returned",
    detail:
      "Action asks Vision for a 3D target pose. Harness opens a child contract and returns the pose to Action. The nested request uses no additional Brain call.",
    roles: {
      Harness: "Routes a child contract",
      Vision: "Returns a 3D pose",
      Action: "Uses cuRobo and a 10 Hz diffusion policy",
      Memory: "Shares the pose and grasp evidence",
    },
  },
  {
    frame: 430,
    title: "Confirm grasp",
    owner: "Action",
    check: "Operator confirms the pack is held",
    detail:
      "The wrist view leaves the grasp uncertain. Harness escalates to Brain, which asks the operator to confirm what the gripper is holding.",
    roles: {
      Brain: "Asks the operator",
      Harness: "Escalates uncertain evidence",
      Action: "Waits for grasp confirmation",
    },
  },
  {
    frame: 565,
    title: "Retract",
    owner: "Action",
    check: "Pack held in carry pose",
    detail: "Action retracts into the carry pose. The other pack stays on Table A.",
    roles: {
      Harness: "Verifies grasp completion",
      Action: "Retracts the arm",
      Memory: "Shares the updated carry state",
    },
  },
  {
    frame: 787,
    title: "Transport",
    owner: "Navigation",
    check: "Arrival at Table B",
    detail: "Navigation guides the base to Table B while the robot holds the pack.",
    roles: {
      Brain: "Delegates transport",
      Harness: "Checks arrival",
      Navigation: "Drives to Table B",
      Memory: "Shares map and carry state",
    },
  },
  {
    frame: 1125,
    title: "Place",
    owner: "Action",
    check: "Pack moved onto Table B",
    detail: "Action positions the pack on Table B and opens the gripper.",
    roles: {
      Brain: "Delegates placement",
      Harness: "Checks placement evidence",
      Action: "Places and releases the pack",
    },
  },
  {
    frame: 1335,
    title: "Confirm placement",
    owner: "Action",
    check: "Operator confirms placement",
    detail:
      "Brain asks the operator to confirm the placement. Harness uses the confirmation alongside the execution evidence.",
    roles: {
      Brain: "Asks the operator",
      Harness: "Records confirmation",
      Action: "Reports the placement state",
    },
  },
  {
    frame: 1478,
    title: "Report",
    owner: "Vision",
    check: "Photo and final report delivered",
    detail:
      "Vision captures the evidence from Table B. Brain reports that one pack was moved and the other stayed on Table A.",
    roles: {
      Brain: "Sends photo and report",
      Harness: "Closes the verified task",
      Vision: "Captures the Table B photo",
      Memory: "Retains verified experience",
    },
  },
] satisfies readonly {
  frame: number;
  title: string;
  owner: string;
  check: string;
  detail: string;
  roles: Partial<Record<(typeof replayRoles)[number], string>>;
}[];
