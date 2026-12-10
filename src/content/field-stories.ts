export type FieldStory = {
  id: string;
  title: string;
  instruction: string;
  result: string;
  image: string;
  video: string;
  imageAlt: string;
  clipDescription: string;
};
export const fieldStories: FieldStory[] = [
  {
    id: "search",
    title: "Find the fan",
    instruction:
      "Search room0 and room1 for a white floor-standing fan. Send a photo showing where it is.",
    result:
      "I confirmed the approximately 1-meter-tall white floor-standing fan in room1, beside a light wooden wall.",
    image: "/media/fan-result.webp",
    video: "/media/fan-search.mp4",
    imageAlt: "White floor-standing fan beside a wooden wall, photographed by the robot",
    clipDescription:
      "The robot changes its viewpoint; a white fan enters view beside the wooden wall.",
  },
  {
    id: "count",
    title: "Count before acting",
    instruction:
      "Check the tissues on Table A. Move one if there are two packs; leave it in place if there is only one.",
    result: "I found one pack of tissues on Table A, so I left it there and did not pick it up.",
    image: "/media/tissue-result.webp",
    video: "/media/table-approach.mp4",
    imageAlt: "One blue tissue pack on Table A in the robot’s delivered photo",
    clipDescription:
      "The robot approaches Table A and brings the tissue pack into a closer camera view.",
  },
  {
    id: "update",
    title: "Change the task",
    instruction:
      "Cancel the tissue check. Check whether there is a water jug on the dispenser and take a photo.",
    result:
      "The tissue-checking task was canceled. There is a water jug on top of the dispenser; it’s clearly visible in the inspection.",
    image: "/media/dispenser-result.webp",
    video: "/media/dispenser-approach.mp4",
    imageAlt: "A blue water jug mounted on the dispenser in the robot’s inspection photo",
    clipDescription:
      "After the task changes, the robot turns toward the water dispenser and observes the blue water jug.",
  },
];
export const viewpointFrames = [
  {
    image: "/media/tissues-obstructed.webp",
    actor: "Vision → Harness",
    title: "Request a clearer view",
    text: "A person obscures part of Table A. Vision can see at least two packs and requests a new viewpoint to check the total.",
    alt: "The robot sees a person blocking the left side of a white table, with a blue tissue pack visible on the right.",
  },
  {
    image: "/media/tissues-reposition.webp",
    actor: "Harness → Navigation",
    title: "Move under a child contract",
    text: "Harness checks the request and pauses Vision’s inspection. Navigation changes the base viewpoint under a child contract and reports arrival.",
    alt: "During repositioning the head camera looks diagonally along the tabletop, with one pack near the left edge.",
  },
  {
    image: "/media/tissues-confirmed.webp",
    actor: "Navigation → Harness → Vision",
    title: "Resume the count",
    text: "Harness returns the child’s evidence to Vision. Vision resumes the original inspection, confirms two packs and saves this photograph.",
    alt: "The returned head-camera photograph shows the white tabletop and two separate blue tissue packs.",
  },
];
