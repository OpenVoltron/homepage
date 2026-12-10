import type { Bilingual } from "@/lib/site";

export type FieldStory = {
  id: string;
  title: Bilingual;
  instruction: Bilingual;
  result: Bilingual;
  image: string;
  video: string;
  imageAlt: Bilingual;
  clipDescription: Bilingual;
};

export const fieldStories: FieldStory[] = [
  {
    id: "search",
    title: { en: "Find the fan", zh: "寻找落地扇" },
    instruction: {
      en: "Search room0 and room1 for a white floor-standing fan. Send a photo showing where it is.",
      zh: "在 room0 和 room1 寻找白色落地扇，拍照告诉我它在哪里。",
    },
    result: {
      en: "I confirmed the approximately 1-meter-tall white floor-standing fan in room1, beside a light wooden wall.",
      zh: "已确认约一米高的白色落地扇位于 room1，旁边是浅色木墙。",
    },
    image: "/media/fan-result.webp",
    video: "/media/fan-search.mp4",
    imageAlt: {
      en: "White floor-standing fan beside a wooden wall, photographed by the robot",
      zh: "机器人拍摄的白色落地扇，位于木墙旁",
    },
    clipDescription: {
      en: "The robot changes its viewpoint; a white fan enters view beside the wooden wall.",
      zh: "机器人调整视角，木墙旁的白色落地扇进入画面。",
    },
  },
  {
    id: "count",
    title: { en: "Count before acting", zh: "先观察，再决定" },
    instruction: {
      en: "Check the tissues on Table A. Move one if there are two packs; leave it in place if there is only one.",
      zh: "检查桌 A 的纸巾。两包就搬走一包，只有一包则保持原位。",
    },
    result: {
      en: "I found one pack of tissues on Table A, so I left it there and did not pick it up.",
      zh: "桌 A 上有一包纸巾，因此留在原位，没有抓取。",
    },
    image: "/media/tissue-result.webp",
    video: "/media/table-approach.mp4",
    imageAlt: {
      en: "One blue tissue pack on Table A in the robot’s delivered photo",
      zh: "机器人交付的照片：桌 A 上的一包蓝色包装纸巾",
    },
    clipDescription: {
      en: "The robot approaches Table A and brings the tissue pack into a closer camera view.",
      zh: "机器人接近桌 A，纸巾包在镜头中逐渐清晰。",
    },
  },
  {
    id: "update",
    title: { en: "Change the task", zh: "途中更换任务" },
    instruction: {
      en: "Cancel the tissue check. Check whether there is a water jug on the dispenser and take a photo.",
      zh: "取消纸巾检查，改查饮水机上有没有水桶，并拍照。",
    },
    result: {
      en: "The tissue-checking task was canceled. There is a water jug on top of the dispenser; it’s clearly visible in the inspection.",
      zh: "纸巾检查任务已取消。饮水机顶部有水桶，在检查画面中清晰可见。",
    },
    image: "/media/dispenser-result.webp",
    video: "/media/dispenser-approach.mp4",
    imageAlt: {
      en: "A blue water jug mounted on the dispenser in the robot’s inspection photo",
      zh: "机器人检查照片中，蓝色水桶位于饮水机顶部",
    },
    clipDescription: {
      en: "After the task changes, the robot turns toward the water dispenser and observes the blue water jug.",
      zh: "任务更换后，机器人转向饮水机，观察顶部的蓝色水桶。",
    },
  },
];

export const searchFrames = [
  {
    image: "/media/fan-observe.webp",
    actor: "Vision",
    title: { en: "Target not confirmed", zh: "尚未确认目标" },
    alt: {
      en: "Office chairs and desks in the initial camera view; the fan is not visible",
      zh: "初始相机画面中的办公桌椅，尚未看到风扇",
    },
  },
  {
    image: "/media/fan-turn.webp",
    actor: "Navigation",
    title: { en: "Adjust the viewpoint", zh: "调整位置与朝向" },
    alt: {
      en: "The camera view shifts toward the wooden wall as the robot repositions",
      zh: "机器人换位转向时，相机视角向木墙移动",
    },
  },
  {
    image: "/media/fan-result.webp",
    actor: "Vision",
    title: { en: "Identify & photograph", zh: "确认目标并拍照" },
    alt: {
      en: "The delivered photo shows the white fan beside the wooden wall",
      zh: "最终交付照片显示木墙旁的白色风扇",
    },
  },
];
