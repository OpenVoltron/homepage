export type ToolIcon =
  | "camera"
  | "detect"
  | "mask"
  | "geometry"
  | "route"
  | "target"
  | "map"
  | "move"
  | "turn"
  | "eye"
  | "memory"
  | "plan"
  | "check"
  | "stop"
  | "recover"
  | "arm"
  | "grip"
  | "switch"
  | "wait";

const projectMarks = {
  dino: { file: "grounding-dino.webp", owner: "Grounding DINO", width: 23, height: 23 },
  meta: { file: "meta.svg", owner: "Meta", width: 22, height: 22 },
  nav2: { file: "nav2.webp", owner: "Nav2", width: 16, height: 29 },
  graspnet: { file: "graspnet.webp", owner: "GraspNet", width: 63, height: 10 },
  nvidia: { file: "nvidia.png", owner: "NVIDIA", width: 49, height: 9 },
  omnigibson: { file: "omnigibson.webp", owner: "OmniGibson", width: 21, height: 21 },
} as const;

export { projectMarks };
export type Tool = { id: string; label: string; icon: ToolIcon; logo?: keyof typeof projectMarks };

function tool(id: string, label: string, icon: ToolIcon, logo?: Tool["logo"]): Tool {
  return { id, label, icon, logo };
}

export type SkillArt =
  "inspection" | "route" | "search" | "motion" | "recovery" | "grasp" | "place" | "toggle" | "arm";

type Skill = {
  name: string;
  art: SkillArt;
  description: string;
  relation: "Uses tools" | "Runs with" | "Uses adapter" | "Checks motion with";
  uses: Tool[];
};
export type CapabilityMap = {
  skills: Skill[];
  directExample: string;
  groups: { name: string; tools: Tool[] }[];
};

const capture = tool("vision.photo.capture", "Capture photo", "camera");
const detect = tool("vision.object.detect", "Detect · Grounding DINO", "detect", "dino");
const segment = tool("vision.object.segment", "Segment · SAM", "mask", "meta");
const geometry = tool("vision.object.geometry", "Measure geometry", "geometry");

const preview = tool("preview_path", "Preview path", "route");
const selectView = tool("select_map_viewpoint", "Select map viewpoint", "map");
const visitView = tool("move_to_viewpoint", "Move to viewpoint", "move");
const inspect = tool("inspect", "Inspect with Vision", "eye");
const recoveryTools = [
  tool("local_move", "Local move", "move"),
  tool("local_turn", "Local turn", "turn"),
  tool("wait", "Wait", "wait"),
  tool("observe", "Observe", "eye"),
  tool("resume_navigation", "Resume route", "route"),
  tool("finish_recovery", "End recovery", "stop"),
];
const nav2 = tool("nav2", "Nav2", "route", "nav2");
const readPosture = tool("get_current_posture", "Read posture", "arm");
const anygrasp = tool("anygrasp", "AnyGrasp", "grip", "graspnet");
const contact = tool("semantic_toggle", "OmniGibson contact primitive", "switch", "omnigibson");
const armMotion = tool("execute_local_arm_motion", "Execute local arm motion", "arm");
const curobo = tool("curobo", "cuRobo", "arm", "nvidia");

export const capabilityMaps: Record<"vision" | "navigation" | "action", CapabilityMap> = {
  vision: {
    skills: [
      {
        name: "Semantic inspection",
        art: "inspection",
        description:
          "Find the requested object, isolate it in the image and measure its shape from depth.",
        relation: "Uses tools",
        uses: [capture, detect, segment, geometry],
      },
    ],
    directExample: "For a photo request, Vision calls the camera and returns the image.",
    groups: [{ name: "Camera & RGB-D perception", tools: [capture, detect, segment, geometry] }],
  },
  navigation: {
    skills: [
      {
        name: "Navigate to a goal",
        art: "route",
        description: "Plan an approach to a room, object or viewpoint.",
        relation: "Runs with",
        uses: [nav2],
      },
      {
        name: "Search a room",
        art: "search",
        description: "Visit new viewpoints and ask Vision to inspect each one.",
        relation: "Uses tools",
        uses: [selectView, visitView, inspect],
      },
      {
        name: "Relative motion",
        art: "motion",
        description: "Move a requested distance or turn through a measured angle.",
        relation: "Checks motion with",
        uses: [tool("RelativeMotionProgress", "Pose feedback", "target")],
      },
      {
        name: "Local recovery",
        art: "recovery",
        description: "Take small, guarded steps and check whether the route can resume.",
        relation: "Uses tools",
        uses: recoveryTools,
      },
    ],
    directExample: "Navigation can preview a path directly, before the base moves.",
    groups: [
      {
        name: "Map & viewpoints",
        tools: [
          tool("localize", "Localize", "target"),
          preview,
          tool("semantic_lookup", "Look up object", "detect"),
          tool("render_localization_map", "Render pose map", "map"),
          tool("propose_viewpoints", "Propose viewpoints", "map"),
          selectView,
        ],
      },
      {
        name: "Motion & observation",
        tools: [
          tool("navigate", "Navigate", "route"),
          visitView,
          tool("move", "Move", "move"),
          tool("turn", "Turn", "turn"),
          tool("recover", "Start recovery", "recover"),
          tool("observe", "Observe", "eye"),
          inspect,
        ],
      },
      {
        name: "Planning & reporting",
        tools: [
          tool("query_memory", "Query memory", "memory"),
          tool("record_memory_use", "Record memory use", "memory"),
          tool("update_plan", "Update plan", "plan"),
          tool("verify", "Verify arrival or coverage", "check"),
          tool("finish", "Finish", "check"),
          tool("report_blocked", "Report blocked", "stop"),
        ],
      },
      { name: "Within the recovery skill", tools: recoveryTools },
      { name: "Navigation backend", tools: [nav2] },
    ],
  },
  action: {
    skills: [
      {
        name: "Grasp an object",
        art: "grasp",
        description: "Propose a grasp from depth and plan a collision-checked arm motion.",
        relation: "Runs with",
        uses: [anygrasp, curobo],
      },
      {
        name: "Place an object",
        art: "place",
        description: "Move the held object onto its support and verify release.",
        relation: "Runs with",
        uses: [curobo],
      },
      {
        name: "Operate a button",
        art: "toggle",
        description: "Make contact and verify that the switch changes state in simulation.",
        relation: "Runs with",
        uses: [contact],
      },
      {
        name: "Local arm motion",
        art: "arm",
        description: "Position the end effector or adjust the gripper opening.",
        relation: "Uses adapter",
        uses: [armMotion],
      },
    ],
    directExample: "Action can read the current arm posture directly from the robot.",
    groups: [
      {
        name: "Posture",
        tools: [
          readPosture,
          tool("restore_initial_posture", "Restore initial posture", "recover"),
          tool("move_to_named_posture", "Move to named posture", "arm"),
          tool("move_to_posture", "Move to posture", "arm"),
        ],
      },
      {
        name: "Observation & preparation",
        tools: [
          tool("observe_manipulation_state", "Observe manipulation state", "eye"),
          tool("inspect_manipulation_gripper", "Inspect gripper", "grip"),
          tool("request_gripper_confirmation", "Request gripper confirmation", "check"),
          tool("prepare_manipulation", "Prepare manipulation", "arm"),
          tool("refine_target", "Refine target", "target"),
        ],
      },
      {
        name: "Completion & handoff",
        tools: [
          tool("prepare_for_next_task", "Prepare for next task", "plan"),
          tool("finish_manipulation", "Finish manipulation", "check"),
          tool("finish_manipulation_unavailable", "Report unavailable", "stop"),
        ],
      },
      { name: "Skill backends & motion adapter", tools: [anygrasp, curobo, contact, armMotion] },
    ],
  },
};
