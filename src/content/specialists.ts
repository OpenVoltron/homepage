type CallStep = { kind: "Skill" | "Tool" | "Backend" | "Check"; name: string };

type SpecialistExample = {
  title: string;
  steps: CallStep[];
  src: string;
  alt: string;
  caption: string;
  project?: {
    name: string;
    url: string;
    logo?: { src: string; width: number; height: number; darkPlate?: boolean };
  };
};

type Specialist = { name: string; examples: SpecialistExample[] };
export const specialists: Record<"vision" | "navigation" | "action", Specialist> = {
  vision: {
    name: "Vision",
    examples: [
      {
        title: "Isolate an object",
        steps: [
          { kind: "Skill", name: "Semantic inspection" },
          { kind: "Tool", name: "Segment · SAM" },
        ],
        src: "/images/specialists/bottle-mask.webp",
        alt: "A blue mask separates the simulated bottle from the tabletop.",
        caption:
          "Vision can ask SAM to segment the selected box. This simulation mask illustrates the target region.",
        project: {
          name: "Segment Anything",
          url: "https://github.com/facebookresearch/segment-anything",
        },
      },
      {
        title: "Deliver a photograph",
        steps: [{ kind: "Tool", name: "Capture photo" }],
        src: "/media/fan-result.webp",
        alt: "The white floor fan in the photograph returned by ASR-01.",
        caption:
          "When asked for a photo, Vision calls the camera tool directly and returns the captured view.",
      },
    ],
  },
  navigation: {
    name: "Navigation",
    examples: [
      {
        title: "Choose a search viewpoint",
        steps: [
          { kind: "Skill", name: "Search a room" },
          { kind: "Tool", name: "Select map viewpoint" },
        ],
        src: "/images/specialists/search-map.webp",
        alt: "Two green candidate regions on the office occupancy map.",
        caption:
          "During search, Navigation validates a reachable viewpoint before moving. For a handoff to Action, it also checks that the pose leaves space for the arm to work.",
      },
      {
        title: "Check a turn",
        steps: [
          { kind: "Tool", name: "Turn" },
          { kind: "Check", name: "Depth clearance" },
        ],
        src: "/images/specialists/depth-guard.webp",
        alt: "Top-down depth cloud with eleven forward guard hits and a right-turn arrow.",
        caption:
          "The base checks clearance for the requested motion. In this offline replay, 11 depth points blocked forward motion and the right-turn check passed.",
      },
    ],
  },
  action: {
    name: "Action",
    examples: [
      {
        title: "Pick up a tissue pack",
        steps: [
          { kind: "Backend", name: "cuRobo" },
          { kind: "Backend", name: "10 Hz diffusion policy" },
        ],
        src: "/media/table-b-poster.jpg",
        alt: "ASR-01 reaches for one of two tissue packs on Table A.",
        caption:
          "In the ASR-01 replay, cuRobo handles arm positioning and a learned policy generates fine arm and gripper motions from camera and joint feedback.",
      },
      {
        title: "Grasp a bottle",
        steps: [
          { kind: "Skill", name: "Grasp an object" },
          { kind: "Backend", name: "AnyGrasp + cuRobo" },
        ],
        src: "/images/specialists/grasp-proposal.webp",
        alt: "Red jaws indicate a proposed grasp on the bottle’s measured surface points.",
        caption:
          "AnyGrasp proposes the jaw pose shown here. On this execution path, cuRobo plans the arm motion.",
        project: {
          name: "cuRobo",
          url: "https://github.com/NVlabs/curobo",
          logo: { src: "/images/projects/nvidia.png", width: 70, height: 13, darkPlate: true },
        },
      },
      {
        title: "Verify a placement",
        steps: [
          { kind: "Skill", name: "Place an object" },
          { kind: "Check", name: "Release & support" },
        ],
        src: "/images/specialists/bottle-placement.webp",
        alt: "Two simulator views of the robot at the coffee table after release.",
        caption:
          "The skill specifies what completion requires. In this simulation the hand is empty and the coffee table supports the bottle after release.",
        project: {
          name: "OmniGibson",
          url: "https://behavior.stanford.edu/omnigibson/",
          logo: { src: "/images/projects/omnigibson.webp", width: 22, height: 22 },
        },
      },
    ],
  },
};
