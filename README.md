# OpenVoltron project website

Next.js App Router + React + TypeScript，纯静态导出。Node.js 22。

## 本地开发

```bash
npm ci
npm run dev
```

访问 `http://localhost:3000`。生产预览：

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 3101
```

## GitHub Pages

项目仓库为 `OpenVoltron/homepage`。如需使用 GitHub Pages，可在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。启用后，推送到 `main` 将触发 `.github/workflows/pages.yml` 构建并发布 `out/`。

工作流从 GitHub Pages 配置读取 `base_path`，用于生成页面路由、logo 和 favicon 的路径。没有服务端 API、图片优化服务或运行时数据依赖。

本地验证仓库子路径：

```bash
NEXT_PUBLIC_BASE_PATH=/homepage npm run build
NEXT_PUBLIC_BASE_PATH=/homepage npm test
NEXT_PUBLIC_BASE_PATH=/homepage npm run preview
```

访问 `http://localhost:3100/homepage/`。恢复根路径预览时，重新运行不带变量的 `npm run build`。

## 内容维护

| 位置                               | 用途                                               |
| ---------------------------------- | -------------------------------------------------- |
| `src/app/`                         | 四个页面的路由、metadata、全局设计变量与响应式样式 |
| `src/components/`                  | 页面组件、导航、主题、交互图表                     |
| `src/content/architecture.ts`      | 契约交互情境、阶段转换与内容                       |
| `src/content/benchmark.ts`         | T1–T5 任务定义                                     |
| `src/content/experiment-labels.ts` | 方法名、分支与场景标签                             |
| `src/content/statistics.json`      | 可发布的聚合统计字段                               |
| `assets/`                          | 用户提供的原始 logo，保持不变                      |
| `public/images/`                   | 压缩后的浅色／深色 logo                            |
| `docs/statistics-sources.json`     | 汇总表来源与 SHA-256；不进入站点构建               |

架构总览按 Brain → Harness → 执行 Agent 组织，契约与逐步汇报分向展示。契约交互包含完成、证据不足、嵌套协助和恢复升级四条路径；同一契约贯穿执行和核验。架构专用样式位于 `src/components/architecture.module.css`，Memory 的状态投影与经验回流可展开查看。

站点仅提供英文内容，文本直接在组件或 `src/content/` 维护。已移除语言切换、语言存储恢复和按语言切换的字体样式。主题变量集中在 `globals.css`，优先使用系统主题；手动选择保存在浏览器本地。响应式断点为 1100、800、540 px。

图表在首次滚入视口后展开，随后不重复播放。切换条件时更新柱宽及区间线；系统启用减少动态效果时关闭过渡。图表同时提供文本值、可展开表格及辅助技术标签。

## 更新统计

仅从正式分析的 **tables/** 读取四个汇总表，通过字段白名单导出。常规安装、构建、部署均不访问 Voltron 仓库。

```bash
python3 scripts/import_statistics.py --source ../voltron/paper/exp_analysis
```

当前展示 T1 的 240 次运行（4 方法 × 6 分支 × 10 次）与真机 50 次运行（2 方法 × 5 场景 × 5 次）。T1 搜索得分和联合成功分别展示；真机使用复核后的最终任务成功率，并单列结果已知的无辅助联合成功分母。所有均值和区间来自正式汇总表。

实验统计仍使用聚合字段。首页和架构页展示经过筛选、裁剪和压缩的实机照片、静音视频片段，以及整理后的任务文本。逐次运行表、完整对话、原始日志、私有路径和原始数据下载链接不进入站点。

## 实机展示素材

`src/content/field-stories.ts` 维护展示文本及资源引用，`src/components/field-stories.tsx` 负责任务切换、按需播放与架构搜索序列。首页通过独立播放器按需展示 ASR-01 检查纸巾的完整成片，行驶与恢复阶段的倍速已标在画面中。海报与图片使用 WebP。

`docs/media-sources.json` 保存素材来源、裁剪区域、剪辑时间、文字加工记录及输入输出 SHA-256，不进入静态导出。新增素材须加入此清单；测试按文件白名单及输出哈希检查 `public/media/` 的导出结果。

契约示例改用仿真的瓶子任务，可切换辨识、搬运和放置：分别由 Vision、Navigation、Action 持有主契约。内容与协助角色集中在 `src/content/architecture.ts`。`src/components/bottle-scene.tsx` 绘制完整的瓶子、桌面、房间与机械臂矢量场景，`contract-art.tsx` 负责证据对照、子契约与结果交接。深浅色插画配色在 `contract-art.module.css` 中维护；场景随步骤切换，减少动态效果设置会关闭入场过渡。

插画参照仿真瓶子演示中的蓝色目标、橙色保护对象、茶几目标与释放后支撑条件；场景与协助分支用于解释协议，不是逐次运行重放。参考路径与素材性质保存在 `docs/media-sources.json`，不进入站点。

重新加工需要 Pillow、FFmpeg 及可访问的正式归档；日常构建无需访问归档：

```bash
python3 scripts/prepare_media.py --source ../voltron
```

单独更新某个加工素材：

```bash
python3 scripts/prepare_media.py --source ../voltron --only fan-result.webp
```

重新生成 logo 时需要 Pillow、NumPy、SciPy：

```bash
python3 scripts/prepare_assets.py
```

此步骤不属于构建流程，生成图像已随源码保存。

## 验证

```bash
npm run typecheck
npm run build
npm test
```

浏览器测试还验证精选媒体白名单、静态资源哈希、完整演示的按需播放、视频时长与首页专题链接。

浏览器测试默认使用 `/usr/bin/google-chrome`，其他机器可通过 `CHROME_PATH` 指定 Chromium 路径。测试包含静态直达路由与资源、主题持久化、移动端菜单与溢出、架构交互、数据筛选、动画、无障碍检查及聚合数据一致性。截图与测试产物位于忽略的 `test-results/`。

参考布局：[ORtopia](https://ortopia.ai/) 与 [BIGSCity](https://bigscity.ai/)。采用中心主视觉、实验室标识、简洁导航及纸色风格；页面组件与图形独立实现。
