import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import statistics from "../src/content/statistics.json";
import { readdirSync, readFileSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { createHash } from "node:crypto";
import mediaManifest from "../docs/media-sources.json";

for (const route of ["", "architecture/", "benchmark/", "experiments/"]) {
  test(`${route || "home"}: static route, assets, keyboard landmarks`, async ({ page }) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    await page.goto(route ? `./${route}` : "./");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("main")).toHaveCount(1);
    const project = page.getByRole("banner").getByRole("link", { name: "OpenVoltron" });
    await expect(project).toHaveAttribute(
      "href",
      new URL("./", test.info().project.use.baseURL).pathname,
    );
    await expect(project.locator(".agent-glyph")).toBeVisible();
    const lab = page.getByRole("contentinfo").getByRole("link", { name: "BIGSCity AI" });
    await expect(lab).toHaveAttribute("href", "https://bigscity.ai/");
    await expect(lab.locator(".lab-light")).toBeVisible();
    await expect(page.locator('[aria-current="page"]')).toHaveCount(1);
    await page.waitForTimeout(200);
    expect(failures).toEqual([]);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("language and theme survive navigation and reload", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Switch to Chinese" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  await expect(page.locator("h1")).toContainText("协同起来");
  await page.getByRole("button", { name: "切换深色" }).click();
  await page.locator(".main-nav").getByRole("link", { name: "实验", exact: true }).click();
  await expect(page.locator("h1")).toContainText("数据呈现");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("h1")).toContainText("数据呈现");
  const results = await new AxeBuilder({ page }).withTags(["wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("contract evidence gates continuation and completion", async ({ page }) => {
  await page.goto("./architecture/");
  const execution = page.locator("#contract-execution");
  const contract = execution.locator("[data-verified]");
  await page.getByRole("button", { name: "Report the step, with evidence", exact: true }).click();
  await expect(contract).toHaveAttribute("data-verified", "false");
  await expect(execution.locator('[data-state="done"]')).toBeVisible();
  await page.getByRole("button", { name: "Missing evidence", exact: true }).click();
  await page.getByRole("button", { name: "Keep the contract open", exact: true }).click();
  await expect(execution).toContainText("Evidence incomplete");
  await expect(execution).toContainText("Continue ↩ Action");
  await expect(contract).toHaveAttribute("data-verified", "false");
  await expect(execution.locator('[data-state="incomplete"]')).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(["wcag2aa"]).analyze()).violations).toEqual([]);
  await expect(execution.getByText("Closed", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Gather the missing evidence", exact: true }).click();
  await expect(execution.locator('[data-state="observed"]')).toBeVisible();
  await page.getByRole("button", { name: "The evidence meets the contract", exact: true }).click();
  await expect(execution).toContainText("Success → close K");
  await expect(contract).toHaveAttribute("data-verified", "true");
  await expect(execution.locator('[data-state="done"]')).toBeVisible();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(execution.getByText("Closed", { exact: true })).toBeVisible();
  await expect(execution).toContainText("Verified outcome & evidence");
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(execution.getByText("Closed", { exact: true })).toHaveCount(0);
});

test("benchmark family changes the task", async ({ page }) => {
  await page.goto("./benchmark/");
  await page.getByRole("button", { name: /T4/ }).click();
  await expect(page.locator("#task-detail")).toContainText("Runtime disturbances");
  await page.getByRole("button", { name: /T5/ }).click();
  await expect(page.locator("#task-detail")).toContainText("Multi-episode sequences");
});

test("nested assistance preserves the primary contract and resumes Action", async ({ page }) => {
  await page.goto("./architecture/");
  const execution = page.locator("#contract-execution");
  await page.getByRole("button", { name: "Ask a peer", exact: true }).click();
  await page.getByRole("button", { name: "Nest a child contract", exact: true }).click();
  await expect(execution).toContainText("Holds responsibility");
  await expect(execution).toContainText("Action");
  await expect(execution).toContainText("Inspect support after release");
  await expect(execution.getByText("Holds responsibility").locator("..")).toContainText("Action");
  await expect(
    execution.getByText("Inspect support after release.", { exact: true }).locator(".."),
  ).toContainText("Vision");
  expect((await new AxeBuilder({ page }).withTags(["wcag2aa"]).analyze()).violations).toEqual([]);
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(execution).toContainText("Peer evidence returned");
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(execution).toContainText("Brain has not started another planning round");
  await expect(execution.getByText("Closed", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Complete", exact: true }).click();
  await expect(page.getByRole("button", { name: "Previous step", exact: true })).toBeDisabled();
  await expect(execution).toContainText("Bind the subtask to a contract");
});

test("contract boundaries govern recovery and escalation", async ({ page }) => {
  await page.goto("./architecture/");
  const execution = page.locator("#contract-execution");
  await page.locator("summary").filter({ hasText: "Execution boundaries" }).click();
  await expect(execution).toContainText("recovery retries and assistance calls each have a limit");
  await page.getByRole("button", { name: "Recover & escalate", exact: true }).click();
  await page.getByRole("button", { name: "Retry within the boundary", exact: true }).click();
  await expect(execution.getByText("Closed", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(execution.getByText("Closed", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(execution).toContainText("Harness returns failure with the accumulated evidence");
  await page.locator("summary").filter({ hasText: "Memory" }).click();
  await expect(page.getByText("State projection", { exact: false })).toBeVisible();
  await expect(page.getByText("Retrieved experience", { exact: false })).toBeVisible();
});

test("bottle subtasks change ownership, child responsibility and evidence", async ({ page }) => {
  await page.goto("./architecture/");
  const execution = page.locator("#contract-execution");
  const examples = [
    {
      label: "Identify Vision",
      task: "identify",
      owner: "Vision",
      peer: "Navigation",
      criterion: "Blue marker confirmed",
      help: "Move to a clear viewpoint.",
    },
    {
      label: "Carry Navigation",
      task: "carry",
      owner: "Navigation",
      peer: "Action",
      criterion: "Bottle remains held",
      help: "Stabilize the held bottle.",
    },
    {
      label: "Place Action",
      task: "place",
      owner: "Action",
      peer: "Vision",
      criterion: "Released & stably supported",
      help: "Inspect support after release.",
    },
  ];
  for (const example of examples) {
    await page
      .getByRole("group", { name: "Bottle subtasks" })
      .getByRole("button", { name: example.label })
      .click();
    await expect(execution.locator("[data-verified]")).toHaveAttribute("data-verified", "false");
    await expect(execution).toContainText(example.criterion);
    await expect(execution.locator("[data-scene]")).toHaveAttribute("data-scene", example.task);
    await page.getByRole("button", { name: "Ask a peer", exact: true }).click();
    await page.getByRole("button", { name: "Nest a child contract", exact: true }).click();
    await expect(execution.getByText("Holds responsibility").locator("..")).toContainText(
      example.owner,
    );
    await expect(execution.getByText(example.help, { exact: true }).locator("..")).toContainText(
      example.peer,
    );
    await page
      .getByRole("button", { name: "The evidence meets the contract", exact: true })
      .click();
    await expect(execution.locator("[data-verified]")).toHaveAttribute("data-verified", "true");
  }
  await expect(execution).not.toContainText("fan");
  await expect(execution.locator("img")).toHaveCount(0);
});

for (const width of [320, 390, 768]) {
  test(`contract artwork ${width}: translated states fit and retain accessible scenes`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("./architecture/");
    const execution = page.locator("#contract-execution");
    const states = [
      ["Complete", "完成任务", "Close the delegation", "结束委派，交回结果"],
      ["Ask a peer", "跨 Agent 协助", "Nest a child contract", "在主委派内创建子契约"],
      [
        "Recover & escalate",
        "恢复与升级",
        "Return the unresolved task to Brain",
        "将未解决的任务交回 Brain",
      ],
    ];
    for (const language of ["en", "zh"]) {
      if (language === "zh") await page.getByRole("button", { name: "Switch to Chinese" }).click();
      for (const theme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
        for (const [enScenario, zhScenario, enStage, zhStage] of states) {
          await page
            .getByRole("button", { name: language === "en" ? enScenario : zhScenario, exact: true })
            .click();
          await page
            .getByRole("button", { name: language === "en" ? enStage : zhStage, exact: true })
            .click();
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          ).toBe(true);
          const scene = execution.locator("[data-scene]");
          await expect(scene).toHaveCount(1);
          await expect(scene).toHaveAccessibleName(/Illustrated|插画/);
          await expect(scene).toBeVisible();
        }
      }
    }
  });
}

test("charts use formal statistics and update scenario, metric and costs", async ({ page }) => {
  await page.goto("./experiments/");
  await expect(page.locator("#search .bar-value").first()).toHaveText("0.849");
  await page.getByLabel("Condition", { exact: true }).selectOption("T1-A-K");
  await page.getByRole("button", { name: "Joint success", exact: true }).click();
  const row = statistics.search.find(
    (entry) => entry.branch === "T1-A-K" && entry.method === "full_voltron",
  )!;
  await expect(page.locator("#search .bar-value").first()).toHaveText(
    `${(row.successRate * 100).toFixed(1)}%`,
  );
  await page.getByLabel("Scenario", { exact: true }).selectOption("T2-N2");
  await expect(page.locator("#real-world .bar-value").first()).toHaveText("80.0%");
  await expect(page.locator("#real-world .bar-value").nth(1)).toHaveText("0.0%");
  await page.getByLabel("Cost basis").selectOption("amortized");
  await expect(page.locator(".cost-section tbody tr").nth(1)).toContainText("—");
  await page.getByText("Unassisted joint success", { exact: true }).click();
  await expect(page.locator(".unassisted-stats")).toContainText("0 / 5");
});

test("chart animation reveals once and honors reduced motion", async ({ page }) => {
  await page.goto("./experiments/");
  const chart = page.locator("#real-world .result-chart");
  await expect(chart).not.toHaveClass(/is-visible/);
  await chart.scrollIntoViewIfNeeded();
  await expect(chart).toHaveClass(/is-visible/);
  await page.locator("h1").scrollIntoViewIfNeeded();
  await expect(chart).toHaveClass(/is-visible/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await chart
      .locator(".bar-fill")
      .first()
      .evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe("0s");
});

for (const width of [320, 390, 768]) {
  test(`mobile ${width}: navigation and no overflow in both languages`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const route of ["", "architecture/", "benchmark/", "experiments/"]) {
      await page.goto(route ? `./${route}` : "./");
      await expect(page.locator("h1")).toBeVisible();
      for (const language of ["en", "zh"]) {
        if (language === "zh")
          await page.getByRole("button", { name: "Switch to Chinese" }).click();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
      await page.getByRole("button", { name: "Switch to English" }).click();
    }
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator(".main-nav").getByRole("link", { name: "Architecture" }).click();
    await expect(page.locator("h1")).toContainText("Coordination");
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
}

test("aggregate consistency and publishable fields", () => {
  for (const overall of statistics.search.filter((row) => row.branch === "overall")) {
    const branches = statistics.search.filter(
      (row) => row.method === overall.method && row.branch !== "overall",
    );
    expect(branches.reduce((sum, row) => sum + row.n, 0)).toBe(overall.n);
    expect(branches.reduce((sum, row) => sum + row.score * row.n, 0) / overall.n).toBeCloseTo(
      overall.score,
      12,
    );
  }
  for (const overall of statistics.robot.filter((row) => row.scenario === "overall")) {
    const scenarios = statistics.robot.filter(
      (row) => row.method === overall.method && row.scenario !== "overall",
    );
    expect(scenarios.reduce((sum, row) => sum + row.successes, 0)).toBe(overall.successes);
    expect(scenarios.reduce((sum, row) => sum + row.n, 0)).toBe(25);
  }
  expect(JSON.stringify(statistics)).not.toMatch(
    /run_id|pair_id|\/mnt\/|events\.jsonl|\.mp4|\.png/,
  );
});

for (const route of ["", "architecture/", "benchmark/", "experiments/"]) {
  test(`${route || "home"}: mobile Chinese and dark accessibility`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(route ? `./${route}` : "./");
    await page.getByRole("button", { name: "Switch to Chinese" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(250);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}

test("static export contains aggregates and only the selected processed media", () => {
  const allowedMedia = new Map(mediaManifest.assets.map((item) => [item.file, item.output_sha256]));
  expect(readdirSync("out/media").sort()).toEqual([...allowedMedia.keys()].sort());
  function inspect(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) inspect(path);
      else {
        expect(path).not.toMatch(/\.(csv|jsonl|zip|sqlite|pdf)$/);
        if (path.startsWith(join("out", "media") + "/")) {
          expect(allowedMedia.has(basename(path))).toBe(true);
          expect(createHash("sha256").update(readFileSync(path)).digest("hex")).toBe(
            allowedMedia.get(basename(path)),
          );
        } else {
          expect(path).not.toMatch(/\.(mp4|webm|mov)$/);
        }
        if ([".html", ".js", ".json", ".txt"].includes(extname(path))) {
          expect(readFileSync(path, "utf8")).not.toMatch(
            /\/mnt\/data\/|run_id|pair_id|events\.jsonl|episodes_real_robot/,
          );
        }
      }
    }
  }
  inspect("out");
});

test("real-robot clips load on demand and reset when the task changes", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".mp4")) videoRequests.push(request.url());
  });
  await page.goto("./");
  const showcase = page.getByRole("region", { name: "Through the robot’s eyes." });
  await showcase.scrollIntoViewIfNeeded();
  await expect(showcase.locator("video")).toHaveAttribute("preload", "none");
  expect(videoRequests).toEqual([]);
  await showcase.getByRole("button", { name: "Play clip — Find the fan", exact: true }).click();
  await expect
    .poll(() => showcase.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  expect(
    await showcase.locator("video").evaluate((video: HTMLVideoElement) => video.duration),
  ).toBeCloseTo(18, 0);
  const previousVideo = await showcase.locator("video").elementHandle();
  await showcase.getByRole("button", { name: "Count before acting", exact: true }).click();
  expect(await previousVideo!.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await expect(showcase).toContainText("I found one pack of tissues");
  expect(
    await showcase
      .locator("video")
      .evaluate((video: HTMLVideoElement) => video.paused && video.currentTime === 0),
  ).toBe(true);
  await showcase
    .getByRole("button", { name: "Play clip — Count before acting", exact: true })
    .click();
  await expect
    .poll(() => showcase.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  await showcase.getByRole("button", { name: "Change the task", exact: true }).click();
  await expect(showcase).toContainText("The tissue-checking task was canceled");
  await showcase.getByRole("button", { name: "Play clip — Change the task", exact: true }).click();
  await expect
    .poll(() => showcase.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Switch to Chinese" }).click();
  await expect(page.locator("#field-story")).toContainText("纸巾检查任务已取消");
});

test("architecture search trace uses the selected real camera frames", async ({ page }) => {
  await page.goto("./architecture/");
  const trace = page.getByRole("region", { name: "A search in practice." });
  await expect(trace.getByRole("img")).toHaveCount(3);
  await trace.scrollIntoViewIfNeeded();
  for (const img of await trace.getByRole("img").all()) {
    await expect
      .poll(() => img.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
  }
  await expect(trace).toContainText("Brain then requests the photograph");
});
