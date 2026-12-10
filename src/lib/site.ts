const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
export const asset = (path: string) => `${basePath}${path}`;
export const navigation = [
  { href: "/", label: "Home" },
  { href: "/architecture/", label: "Architecture" },
  { href: "/benchmark/", label: "Benchmark" },
  { href: "/experiments/", label: "Experiments" },
] as const;
