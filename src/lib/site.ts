const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
export const asset = (path: string) => `${basePath}${path}`;

export const navigation = [
  { href: "/", en: "Home", zh: "首页" },
  { href: "/architecture/", en: "Architecture", zh: "架构" },
  { href: "/benchmark/", en: "Benchmark", zh: "Benchmark" },
  { href: "/experiments/", en: "Experiments", zh: "实验" },
] as const;

export type Language = "en" | "zh";
export type Bilingual = { en: string; zh: string };
