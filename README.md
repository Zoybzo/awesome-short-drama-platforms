# Awesome Short Drama Platforms

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [English](README.en.md)

一份只盯短剧 / 漫剧**制作端**的精选清单：能跑起来的平台、后期基础件、配音口型工具、Agent Skills 和互补清单。

数据快照：2026-12-20 · 收录 49 个项目

## 为什么再做一份清单？

- **只收制作端**：不堆模型、Skill、提示词的数量，聚焦能把剧本变成片子的工具，以及它们依赖的后期、配音与编剧能力。
- **统一工程维度**：部署方式、模型 / 离线要求、协作与审片、License 放在同一套字段里对比，方便选型。
- **中英双语 + 结构化**：`data/projects.json` 是唯一数据源，中英文 README 的表格都由脚本生成，不再手工维护两份表格。
- **诚实标注核验程度**：星数和 License 取自 2026-12-20 的 GitHub API，功能描述来自 README；没有逐一部署实测，README 没写清楚的一律标「未注明」，不脑补协作或离线能力。

## 按需求速查

- 想在局域网 / 工作室内多人实时协作、多人审片 → **DramaMesh**
- 想用桌面端 + 无限画布做短剧 → **Toonflow**、**Moyin Creator**、**Nomi**
- 想让素材和项目数据留在本机 → **LocalMiniDrama**（数据本地存储，生成仍调用云端模型）、**Nomi**（桌面端，可接云端或本地 ComfyUI）
- 想接自己的 API Key / 多模型路由 → **Toonflow**、**wind-comic**、**Huobao Drama**、**Jellyfish**
- 想 Docker 自托管、团队一起用 → **wind-comic**、**Jellyfish**、**ArcReel**、**Rongguang**
- 想自己搭后期 / 时间轴流水线 → **FFmpeg**、**OpenTimelineIO**、**pyJianYingDraft**、**Shotcut**
- 想给 Agent 装编剧 / 分镜方法 → **shuohao-skills**、**drama-skills**、**manju-laoli-skill**、**ai-film-skills**

## 图例

| 字段 | 取值含义 |
| --- | --- |
| 部署 | 只写 README 明确提到的部署方式（Web、Docker、桌面客户端、CLI、自部署等）；「未注明」表示 README 没写明。 |
| 协作 | 只有 README 明确提到多人 / 团队 / 审片 / 评论 / 实时协作时才填写；Agent 的多智能体协作不算多人协作，一律记「未注明」。「未注明」不等于不支持。 |
| 模型 | 从 README 原文概括的模型接入方式（本地 Ollama、ComfyUI、自带 API Key、OpenAI 兼容、内置离线引擎等）；「未注明」表示 README 没说明。 |
| License | 取 GitHub API 的 SPDX，API 为 null 时查仓库 LICENSE 或 README；「未声明」表示找不到明确许可。部分条目不是 OSI 开源许可（如 Elastic-2.0、源码可用协议、CC BY-NC-SA），商用前请查看原仓库。 |

## 一站式短剧制作平台

星数为 2026-12-20 快照，按星降序；DramaMesh 作为作者自荐置顶。协作列仅依据 README 明确记载，「未注明」不等于不支持。

<!-- BEGIN:platforms-table -->
| 项目 | ⭐ | License | 部署 | 协作 | 模型 | 一句话 |
| --- | ---: | --- | --- | --- | --- | --- |
| [DramaMesh](https://github.com/Zoybzo/drama-mesh) <sub>（作者自荐）</sub> | 0 | MIT | Web / 自部署 | 局域网实时协作（作者自测） | 自带离线引擎（可接自有 Key） | Web 端短剧制作全链路平台 + 局域网多人实时协作（在线成员/角色分工/实体软锁/实时聊天/多人审片）+ 真实 FFmpeg 成片导出；自带离线引擎。 |
| [Toonflow](https://github.com/HBAI-Ltd/Toonflow-app) | 24,865 | MIT | 桌面 / Docker / 自部署 | 团队多租户；同一画布实时共享节点、连线与光标 | 在线供应商 / 第三方 API / 本地大模型 / ComfyUI | 无限画布 + AI Agent 的短剧/漫剧制作平台，覆盖剧本、分镜、角色场景资产、3D 白模预演与图像视频生成。 |
| [Huobao Drama](https://github.com/chatfire-AI/huobao-drama) | 18,532 | CC BY-NC-SA 4.0 | Web / 本地源码 / Electron 桌面 / Docker | 未注明 | 自带 API Key（OpenAI 兼容、Gemini、火山引擎） | TypeScript 全栈短剧自动化生产平台，剧本、角色、分镜、视频生成、配音与 FFmpeg 合成导出一条龙。 |
| [waoowaoo](https://github.com/waooAI/waoowaoo) | 15,110 | Elastic-2.0 | Docker Compose 自托管（预构建镜像，Caddy HTTPS） | 未注明 | 自带 OpenRouter API Key | 预览版 AI 影视/短剧生产平台，画布 + 助手，小说改编、分镜、参考图与视频生成。 |
| [Jellyfish](https://github.com/Forget-C/Jellyfish) | 7,726 | Apache-2.0 | Docker Compose 自托管 | 未注明 | 自带 API Key（可配置图像/视频模型） | AI 短剧工作台：章节拆场、共享资产库、分镜画布候选帧对比、图片转视频对话与 MCP 接入。 |
| [ArcReel](https://github.com/ArcReel/ArcReel) | 7,674 | AGPL-3.0 | Docker Compose 自托管 | 未注明 | 自带 API Key，多供应商可配 | Agent 驱动的自托管 AI 视频工作台，把小说或剧本转成角色、场景、分镜、视频与剪映草稿，带跨镜头一致性与费用追踪。 |
| [PRINTFILM](https://github.com/yi1108/printfilm) | 7,082 | MIT | Docker 一键启动 / 本机三进程 + 中间件容器 | 未注明 | 自带 API Key（TokenFree，OpenAI 兼容） | AI 漫剧与 AI 短视频分步创作平台：文案分镜、参考图生图、图生视频、合成预览，带管理后台与模型路由。 |
| [DramaClaw](https://github.com/dramaclaw/dramaclaw) | 5,549 | Elastic-2.0 | Docker Compose 自托管（发布镜像） | 未注明 | OpenAI 兼容网关（官方 DC Key 或自有供应商）；可选本地模型 | 可自托管的 AI 漫剧生产线：智能体与无限画布共用资产库，从手稿到多集成片，覆盖剧本、分镜、3D 预演与视频工具。 |
| [Moyin Creator](https://github.com/MemeCalculate/moyin-creator) | 4,934 | AGPL-3.0 | 桌面客户端（Electron，Windows 打包） | 未注明 | 自带 API Key，多供应商调度与 Key 轮询 | 面向影视生产的 Electron 桌面工具，剧本→角色→场景→导演→Seedance/多模型批量生成，支持多镜头合并叙事。 |
| [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama) | 2,703 | MIT | 桌面客户端（Windows exe）/ 本地源码 | 未注明 | 自带 API Key（火山 Seedance、通义万相、可灵、Vidu 等） | 本地 AI 短剧/漫剧生成工具：自带画布，故事到分镜到视频，素材存本机，接入自己的模型 Key。 |
| [BigBanana AI Director](https://github.com/shuyu-labs/BigBanana-AI-Director) | 2,508 | CC BY-NC-SA 4.0 | 在线版 / Docker 自托管 / 桌面客户端（Windows、macOS） | 未注明 | 自带 API Key（AntSK API、Veo 等） | 工业化 AI 漫剧/短剧工作台，Script-to-Asset-to-Keyframe 流程，覆盖剧本、角色、分镜、关键帧、配音与成片，提供三种运行方式。 |
| [Yingce (open-ai-canvas)](https://github.com/ddcat-ai/open-ai-canvas) | 2,344 | MIT | 本地自部署（bun + 前后端）/ Docker Compose | 未注明 | 自部署模型渠道（后台配置） | 开源 AI 影视/短剧创作工作台：小说上传到拆集、角色、分镜、视频合成；无限画布 + 世界引擎 + Agent，可自托管。 |
| [AI Story](https://github.com/xhongc/ai_story) | 2,233 | CC BY-NC-SA 4.0 | Docker Compose 一键启动 | 未注明 | 自带 API Key（OpenAI 兼容、ComfyUI、多模型配置） | AI 故事视频自动化平台：文案、分镜、图片、运镜、图生视频一键成片，含漫剧工作室、3D 导演台与多轨剪辑。 |
| [AID Studio](https://github.com/shijue-aid/aid-studio) | 2,100 | MIT | Docker / systemd 自部署 / 在线体验 | 无限画布多人协作 | 自带 API Key，后台配置供应商与计费 | 可自托管的开源影视创作工作台，面向漫剧、短剧与短片，含无限画布、分镜、配音、一键成片、导演台与预演台。 |
| [AIComicBuilder](https://github.com/LingyiChen-AI/AIComicBuilder) | 2,024 | Apache-2.0 | Docker / 本地自部署（pnpm） | 未注明 | 自带 API Key（OpenAI / Gemini / Kling / Seedance / Veo） | AI 动态漫剧生成器：导入剧本自动解析角色与分集，分镜工作流多视图，多模型生成并合成动画视频。 |
| [VideoClaw](https://github.com/HITsz-TMG/VideoClaw) | 1,949 | MIT | 本地安装（install.sh / install.bat）/ WebUI | 未注明 | 自带 API Key（OpenAI 兼容 / Qwen / DeepSeek / GPT / Gemini / Wan / Kling 等） | AI 创意视频生成员工：剧本策划、角色场景、分镜、参考图、视频生成与后期剪辑全流程，支持 OpenClaw 对话与无限续写。 |
| [Rongguang (ai-fusion-video)](https://github.com/Stonewuu/ai-fusion-video) | 1,892 | MIT | Docker Compose 自托管（Java 后端 + Next.js 前端） | 项目成员与协作角色；画布分享给成员共同编辑、评论和保存版本 | 集中配置文本/图像/视频模型（OpenAI 兼容、Anthropic、Gemini、DashScope、Ollama、ComfyUI） | 基于 Agent 的全流程 AI 短剧/漫剧创作平台，含无限画布、融光助手、ComfyUI 工作流、项目团队与版本管理。 |
| [LingGuo Drama](https://github.com/LingGuoAI/LingGuo-Drama) | 1,719 | MIT | Docker Compose + Nginx / 本地开发 | 未注明 | 自带 API Key（OpenAI、GetGoAPI、火山、MiniMax 等） | 开源自托管 AI 短剧/漫剧后台工作台：剧本、角色场景道具提取、分镜、图片/视频生成与 FFmpeg 合并。 |
| [AICON (ai-moive-studio)](https://github.com/869413421/ai-moive-studio) | 1,691 | Apache-2.0 | Docker Compose 自托管 / 在线版 | 未注明 | 自带 API Key；OpenAI 兼容网关与自定义 Base URL | 自然语言驱动的无限画布 AI 视频工作台，从剧本拆解、分镜、素材生成、视频合成到分发，支持自托管。 |
| [LumenX](https://github.com/alibaba/lumenx) | 1,563 | MIT | 本地自部署（Python 后端 + Next.js 前端）/ 一键启动 | 未注明 | 自带 API Key（DashScope / MuleRun / Kling 原厂等 10+ 模型） | AI 原生短漫剧与视频创作平台，Studio 覆盖剧本→分镜→资产→视频→合成→导出，另有独立图像/视频 Playground。 |
| [NovaNova Studio](https://github.com/Swayingleaves/novanova-studio) | 1,295 | MIT | Docker Compose 自托管 / 本地源码 | 团队空间与团队账号管理（团队协作） | 自带 API Key（多渠道路由，OpenAI 兼容、ComfyUI 等） | Agent 驱动的 AI 短剧/漫剧全流程平台：无限画布、3D 导演台、小说解析、多模型接入、用户与积分管理。 |
| [Reveric](https://github.com/looplj/reveric) | 1,212 | Reveric Source-Available 1.0 | 桌面客户端（Windows / macOS / Linux 预编译包） | 未注明 | BYOK（OpenAI / Gemini / DeepSeek / 国内厂商 / Ollama 等本地网关） | 本地优先的桌面创作工作台：长篇小说、剧本改编与短剧/漫剧制片，含 Agent、无限画布、3D 导演台与多轨剪辑。 |
| [wind-comic](https://github.com/ChrisChen667788/wind-comic) | 777 | MIT | 本地自部署（Next.js，npm run dev）；SQLite/Postgres | 实时多人协作（Yjs CRDT）；邀请与 viewer/commenter/editor 角色权限；团队工作区 | 自带 Key；OpenAI 兼容 LLM（含 Ollama）、12+ 媒体引擎、可选 ComfyUI | 多 Agent 短剧生产流水线，把一句话或小说转成剧本、分镜、配音与成片，支持多季拆分和角色复用。 |
| [TapCanvas](https://github.com/anymouschina/TapCanvas) | 762 | MIT | 自托管（deploy.sh 一键部署，Docker，amd64/arm64） | 未注明 | 自托管多模型网关，自行配置模型渠道 | Agent 原生无限画布，面向 AI 影视/漫剧/短片：一句话或小说进，角色锁定、分镜、配音、视频与合成产出成片。 |
| [Nomi](https://github.com/aqm857886159/Nomi) | 714 | AGPL-3.0-only | 桌面客户端（macOS、Windows 安装包） | 未注明 | 自带 API Key；云端或本地 ComfyUI（120+ 模型） | 本地优先的 macOS/Windows 桌面 AI 影视无限画布：剧本、分镜、3D 运镜、关键帧、多轨时间线与 MP4 导出，支持 MCP。 |
| [NovelVids](https://github.com/Anning01/novelvids) | 432 | MIT | 在线版 / 本地一键启动 / 可选 Docker 自托管 | 未注明 | 未注明 | 开源 AI 漫剧/短剧全流程工作台：小说或剧本、角色设定、分镜、图片/视频生成、爆款复刻、剪辑与多语言配音字幕。 |
<!-- END:platforms-table -->

## 协作与审片

开源平台里把多人实时协作写进 README 的很少。DramaMesh 支持局域网多人实时协作，包括在线成员、角色分工、实体软锁、实时聊天和多人审片，并且是清单里唯一由作者实际部署并双浏览器实测的条目。

README 有明确协作或审片记载的还有：Toonflow（团队多租户、同一画布实时共享节点 / 连线 / 光标）、wind-comic（Yjs CRDT 实时多人协作、邀请与 commenter / editor 角色、团队工作区）、Rongguang（项目成员与协作角色、画布分享共同编辑 / 评论 / 保存版本）、AID Studio（无限画布多人协作）、NovaNova Studio（团队空间与团队账号管理）。BigBanana AI Director 的 README 则注明多人实时协作需评估商业版方案。

以上均为 README 文字核对结果，没有逐个部署验证；其余条目的协作列统一写「未注明」，不代表项目一定不支持。

## 后期、时间轴与合成基础件

<!-- BEGIN:base-table -->
| 项目 | ⭐ | License | 一句话 |
| --- | ---: | --- | --- |
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | 152,103 | GPL-3.0 | 节点式 AI 图像/视频生成引擎，本地推理与可编程工作流的事实标准之一。 |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | 69,950 | LGPL-2.1+ / GPL-2.0+（可选） | 音视频处理基础工具与库，转码、剪辑、滤镜、拼接与字幕几乎都绕不开它。 |
| [Shotcut](https://github.com/mltframework/shotcut) | 15,997 | GPL-3.0 | 跨平台开源视频剪辑器（Qt / MLT / FFmpeg），支持多轨时间线、滤镜与导出。 |
| [OpenReel Video](https://github.com/Augani/openreel-video) | 6,832 | MIT | 浏览器端视频剪辑器（React / TypeScript / WebCodecs / WebGPU），客户端本地处理，可选接 OpenAI 兼容/Anthropic 助手。 |
| [pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | 5,322 | Apache-2.0 | Python 生成与导出剪映草稿的库，适合批量自动化剪辑与混剪流水线。 |
| [FreeCut](https://github.com/walterlow/freecut) | 2,409 | MIT | 纯浏览器视频剪辑器，基于 WebGPU / WebCodecs / OPFS，本地处理不上传，带多轨、关键帧与导出。 |
| [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | 2,174 | Apache-2.0 | 剪辑时间线交换 API 与格式，用来在工具间读写轨道、片段与素材引用。 |
| [Timeline Studio](https://github.com/chatman-media/timeline-studio) | 247 | MIT | Tauri + Next.js 的 AI 视频剪辑器，Rust 运行时，桌面/CLI/Telegram 审片机器人，可接 OpenAI、DeepSeek、Ollama 等。 |
<!-- END:base-table -->

## 配音 / 口型

<!-- BEGIN:voice-table -->
| 项目 | ⭐ | License | 一句话 |
| --- | ---: | --- | --- |
| [GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) | 64,700 | MIT | 少样本声音克隆与 TTS WebUI，5 秒参考音频零样本，1 分钟数据微调，支持多语言。 |
| [IndexTTS](https://github.com/index-tts/index-tts) | 25,611 | bilibili 模型使用许可 | 工业级零样本 TTS，支持多语言、情感与语速控制、发音修正，提供 Web 演示、Python API 与 vLLM 加速。 |
| [InfiniteTalk](https://github.com/MeiGen-AI/InfiniteTalk) | 8,574 | Apache-2.0 | 音频驱动的无限时长口型同步，支持视频到视频与图片到视频，提供 Gradio 与 ComfyUI 接口。 |
| [Drama3 Studio](https://github.com/nkxx188/Drama3-Studio) | 475 | MIT | 本地 WebUI：围绕 Fish Audio Drama 3 做语音生成、声音克隆、多角色对白与音频编辑，带 Windows 便携包。 |
<!-- END:voice-table -->

## Agent Skills（编剧 / 分镜 / 提示词）

<!-- BEGIN:skill-table -->
| 项目 | ⭐ | License | 一句话 |
| --- | ---: | --- | --- |
| [shuohao-skills](https://github.com/eternityspring/shuohao-skills) | 7,816 | Apache-2.0 | Agent 无关的 AI 短剧制作技能集，含小说改编、角色设定与参考图，Node 标准库脚本，可配模型额度或 ComfyUI/OpenAI 生图。 |
| [drama-skills](https://github.com/zenstory-ai/drama-skills) | 6,016 | MIT | 12 个短剧制作 Agent Skills，覆盖原著分析、分集剧本、视觉设定、图片/视频提示词、剪辑与审查。 |
| [manju-laoli-skill](https://github.com/lixiaoxiao9888-create/manju-laoli-skill) | 3,988 | MIT | AIGC 短剧/漫剧规则库：1 个路由 + 10 个子技能、53 本规则书与 C1–C41 检查项，偏提示词与流程编排。 |
| [ai-film-skills](https://github.com/62656456/ai-film-skills) | 241 | Apache-2.0 | 22 个独立 Agent Skills，覆盖故事、导演、资产、分镜、镜头、提示词与制片，可装进 Codex/Claude Code/Trae 等。 |
<!-- END:skill-table -->

## 其他精选清单（互补）

<!-- BEGIN:list-table -->
| 项目 | ⭐ | License | 一句话 |
| --- | ---: | --- | --- |
| [awesome-short-drama-skills](https://github.com/UnderleveledBuilder/awesome-short-drama-skills) | 3,597 | CC0-1.0 | 121 个短剧 Skill 项目 + 16 个平台，每周自动刷新并人工核对新增，中英双语。 |
| [awesome-ai-drama-generators](https://github.com/bestaidrama/awesome-ai-drama-generators) | 100 | CC0-1.0 | AI 短剧生成器与剧本/小说转剧集工具清单，附电影节与评测资源。 |
| [awesome-manyu](https://github.com/TWO-ICE/awesome-manyu) | 65 | CC0-1.0 | 按生产流水线分类的开源漫剧工具地图，带 License 红绿灯，数据每周自动刷新。 |
| [awesome-ai-drama](https://github.com/DU8866-nice/awesome-ai-drama) | 55 | CC0-1.0 | AI 短剧/漫剧全流程开源工具清单，附监管政策与行业资料，数据每周刷新。 |
| [awesome-ai-short-drama](https://github.com/PAMPAS-Lab/awesome-ai-short-drama) | 52 | 未声明 | AI 短剧 Agent、生产系统与研究资料清单，含结构化 projects.yml。 |
| [awesome-short-drama](https://github.com/charlessnow/awesome-short-drama) | 30 | CC0-1.0 | 短剧应用、制作工具、行业资料与社区资源合集。 |
| [awesome-ai-micro-drama](https://github.com/ken-fs/awesome-ai-micro-drama) | 27 | CC BY 4.0 | 按功能分类的开源微短剧工具清单，与 OpenMicroDrama 站点数据联动。 |
<!-- END:list-table -->

## 收录标准

- 仓库公开可见，面向短剧 / 漫剧制作端，或直接服务制作流程的后期、配音、编剧能力。
- 功能、部署、协作与 License 能在 README 或 GitHub 元数据中核对；不接受纯广告、付费墙或空壳仓库。
- 已归档或超过 12 个月没有推送的仓库不收录。
- 不排名，星数只作为参考；「未注明」比猜测更有用。

## 参与贡献

欢迎提交 PR：修改 `data/projects.json`，然后运行 `node scripts/build_tables.mjs` 重新生成两份 README 的表格。也可以直接用 Issue 表单推荐项目。字段含义、核验口径和提交步骤见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可与免责声明

本清单以 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) 发布。星数会随时间变化，表中为 2026-12-20 快照。功能描述基于各仓库 README 与当天的公开信息整理，未逐一部署实测；项目自身的 License 与使用条款以各自仓库为准。
