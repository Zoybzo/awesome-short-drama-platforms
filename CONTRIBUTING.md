# 参与贡献

欢迎推荐新的短剧 / 漫剧制作端项目，或修正已有条目里过时的星数、License 和功能描述。

## 收录标准

- **公开可见**：GitHub 仓库公开可访问；源码公开或采用源码可用（source-available）许可都可以，但需要在 License 列写清楚。
- **相关**：面向短剧 / 漫剧制作端，或直接服务制作流程的后期、时间轴、合成、配音、口型、编剧 / 分镜技能与互补清单。
- **可核对**：一句话描述、部署方式、协作能力、模型要求都能在 README 或 GitHub 元数据里找到依据。纯广告、付费墙、空壳仓库和已归档仓库不收录。
- **时效**：最后推送超过 12 个月的仓库不收录（可以在 Issue 里说明，维护者会复核）。
- **不排名**：星数只作参考，不按「谁更强」排序；清单里每个条目的字段都按同一口径核对。

## 核验口径（重要）

- **stars**：直接取 GitHub API 的 `stargazers_count`，写入当天快照日期；不要手工估计，也不要沿用其他清单里的旧星数。
- **license**：取 GitHub API 的 `license.spdx_id`。API 返回 `null` 时查仓库的 LICENSE 文件或 README；仍然无法确定就写 `未声明`，不要猜。
- **desc_zh / desc_en**：根据 README 和仓库描述写一句话，不夸大；中英文信息保持一致。
- **deploy / deploy_en**：只写 README 明确提到的部署方式（Web、Docker、桌面客户端、CLI、自部署等）。README 没写就填 `未注明` / `Not documented`。
- **collab / collab_en**：只有 README 明确写到多人 / 团队 / 审片 / 评论 / 实时协作功能时才填写，并尽量写清楚依据。Agent 的多智能体协作不算多人协作；README 没写就填 `未注明` / `Not documented`。
- **model / model_en**：按 README 原文概括模型接入方式，例如本地 Ollama、ComfyUI、自带 API Key、OpenAI 兼容、内置离线引擎。README 没写就填 `未注明` / `Not documented`。
- **verified_at / 链接核对**：每个链接都要实际访问过（`gh api repos/<owner>/<repo>` 返回 200），被重定向或改名的仓库填写最终仓库地址；`verified_at` 写核验日期。

`collab` 的「未注明」表示 README 没有记载，不等于项目不支持；请不要根据功能猜测后补成协作功能。

## 数据结构

唯一数据源是 [`data/projects.json`](data/projects.json)，顶层结构：

```json
{
  "snapshot_date": "2026-12-20",
  "projects": []
}
```

每个项目包含：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | 展示名称 |
| `repo` | 是 | GitHub 仓库 URL |
| `category` | 是 | `platform`、`base`、`voice`、`skill`、`list` 之一 |
| `desc_zh` | 是 | 中文一句话说明 |
| `desc_en` | 是 | 英文一句话说明 |
| `stars` | 是 | 数字，不带千分位 |
| `license` | 是 | SPDX 或简短说明；无法确定写 `未声明` |
| `deploy` / `deploy_en` | `platform` 必填 | 部署方式 |
| `collab` / `collab_en` | `platform` 必填 | 协作能力，没写明就填 `未注明` / `Not documented` |
| `model` / `model_en` | `platform` 必填 | 模型 / 离线要求，没写明就填 `未注明` / `Not documented` |
| `notes` / `notes_en` | 否 | 许可证限制、预览版状态、改名说明等补充信息 |
| `verified_at` | 是 | 核验日期，格式 `YYYY-MM-DD` |

分类含义：

- **platform**：主表，一站式短剧 / 漫剧制作平台。
- **base**：后期、时间轴、合成基础件。
- **voice**：配音与口型工具。
- **skill**：Agent Skills（编剧 / 分镜 / 提示词）。
- **list**：其他精选清单（互补）。

## 提交方式

### 方式一：Issue 表单（推荐先用这个）

打开仓库的 [New Issue](https://github.com/Zoybzo/awesome-short-drama-platforms/issues/new/choose)，选择「推荐项目 / Add a project」，填写表单。表单会询问项目名、仓库 URL、分类、一句话说明、License、部署方式、是否支持多人协作 / 审片（需要给 README 证据）、模型 / 离线要求和备注。

### 方式二：Pull Request

1. Fork 仓库并创建分支。
2. 编辑 `data/projects.json`，按上面的字段补充或修改条目。
3. 运行脚本重新生成两份 README 的表格：

   ```bash
   node scripts/build_tables.mjs
   ```

   脚本零依赖，只需要 Node.js 20 或更高版本；重复运行结果一致。
4. 确认 `README.md` 和 `README.en.md` 的表格已经更新，且没有手工改动 `<!-- BEGIN:... -->` 与 `<!-- END:... -->` 之间的内容。
5. 提交 PR，在说明里贴出核验依据（README 链接或关键段落）。如果修改了已有条目，请说明原因（例如星数更新、License 修正、项目改名）。

提交前请自检：

```bash
node -e "JSON.parse(require('fs').readFileSync('data/projects.json','utf8')); console.log('ok')"
node scripts/build_tables.mjs
```

## English summary

- Public repositories focused on short drama / motion comic production, or directly supporting its post-production, voice, writing, or Agent Skills workflow.
- Stars and licenses must come from the GitHub API on the verification date; use `Not documented` when the README does not state deployment, collaboration, or model details. Multi-agent workflows are not multi-user collaboration.
- Edit `data/projects.json`, run `node scripts/build_tables.mjs` (Node.js 20+, zero dependencies), and open a PR, or use the Add a project issue form. No ranking; descriptions should stay factual and matched between Chinese and English.
