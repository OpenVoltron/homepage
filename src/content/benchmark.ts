export const tasks = [
  {
    id: "T1",
    title: "Search under uncertainty",
    prompt:
      "Search the candidate rooms for the fan. Show where you found it — or where you looked.",
    description:
      "The fan may be in a known room, an unfamiliar scene, or absent. Navigation and Vision coordinate viewpoints and gather visual and spatial evidence for the final report.",
    color: "blue",
  },
  {
    id: "T2",
    title: "Act on the observed state",
    prompt:
      "If there are two tissue packs, move one to the other table. If there is one, leave it in place.",
    description:
      "The robot checks the live scene, chooses whether to transport a pack, then verifies the resulting state. This tests conditional branching across Vision and Action.",
    color: "olive",
  },
  {
    id: "T3",
    title: "Connect information to action",
    prompt:
      "Check the file or webpage for the destination, then verify its constraints before delivery.",
    description:
      "A visual condition or digital source determines where an item should go and how to handle it. The robot follows valid requests and stops when requirements are invalid or conflict.",
    color: "rust",
  },
  {
    id: "T4",
    title: "Adapt while the world changes",
    prompt: "A route is blocked or the instruction changes. Recover and keep the plan current.",
    description:
      "Specialists can recover from local disturbances. A new user instruction can require Brain to cancel the previous plan and issue a new one.",
    color: "ochre",
  },
  {
    id: "T5",
    title: "Bring experience forward",
    prompt: "Check the last known location, then look for the object where it is now.",
    description:
      "The robot can start from a location remembered from an earlier task. If the object has moved, a new observation can correct the outdated experience.",
    color: "blue",
  },
] as const;
