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
export const viewpointChapters = [
  {
    start: 0,
    actor: "Vision → Harness",
    title: "A partial count",
    text: "Vision sees at least two packs. A person blocks part of Table A, so Vision asks for another viewpoint before giving a total.",
  },
  {
    start: 8,
    actor: "Harness → Navigation",
    title: "Change the viewpoint",
    text: "Harness pauses the inspection. Navigation moves the base under a child contract while Vision keeps responsibility for the count.",
  },
  {
    start: 26.65,
    actor: "Navigation → Harness → Vision",
    title: "Verify both packs",
    text: "Harness returns the viewpoint result to Vision. From the new angle, Vision saves a photograph and confirms two packs.",
  },
];
