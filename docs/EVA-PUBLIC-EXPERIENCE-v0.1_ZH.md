# EVA Public Experience v0.1 — 发布规范

**版本：** A-01 v4.12.0 · **3D 场景基线：** A-01 v4.11.3 · **状态：** 配套应用；源代码位于集成分支。

## 目的

为 Eva 和 A-01 项目提供面向公众的入口。界面采用易理解的个人助手工作区：对话、任务、活动和上下文区域。工程 3D Explorer 保持独立，并通过链接访问。

## 界面语言

- Русский (ru)
- English (en)
- 简体中文 (zh)

语言选择器会切换界面文本并设置文档 lang 属性。浏览器不会自动翻译用户消息。所选回复语言通过 locale 字段传递给智能体。

## 机器可读协议

“神经网络语言”采用有版本的 JSON 契约，而不是另一种自然语言。客户端与智能体交换明确的字段、类型、约束和状态。

- Schema：`schemas/eva-agent-message-v0.1.schema.json`
- 协议标识：`eva-agent/0.1`
- 请求字段：`protocol`、`source`、`locale`、`message`
- 响应字段：`protocol`、`status`、`reply`；可选 `conversation_id`、`request_id`、`events`
- 任务事件使用明确的状态类型和时间戳。

JSON Schema 可以验证数据结构，但不能保证模型在缺少系统指令和上下文时理解所有意图。

## Cloudflare Worker

公开网页不包含任何密钥。只有在核实已部署 Worker 的实际路由、CORS 策略和请求格式后，才能配置 Worker URL。目前故意不启用端点：Worker 的部署源码和真实 API 契约尚未纳入此仓库，因此不会猜测路由。

对齐 Worker 后的目标请求：

```json
{
  "protocol": "eva-agent/0.1",
  "source": "eva-sphere-public",
  "locale": "zh",
  "message": "请介绍 A-01 项目"
}
```

目标响应：

```json
{
  "protocol": "eva-agent/0.1",
  "status": "ok",
  "reply": "A-01 是一个以人为中心的基础设施项目。"
}
```

这是目标集成契约，并不代表当前 Worker 已实现该 API。启用客户端之前，必须检查 Cloudflare 源码，并在 Worker 端实现兼容适配。

## 状态真实性

- 当前 HTML 中的任务和活动是界面示例。
- 当前 HTML 不会持久化或同步记忆。
- 真实任务、记忆和事件需要服务端实现。
- 未经服务器确认，界面不得声称任务正在执行。
- 影响发布、财务、基础设施或用户权利的操作必须经过明确确认。

## 保留 A-01 主场景

现有 Three.js r185 v4.11.3 主场景不会被此配套界面替换。公共工作区链接到现有主版本。GitHub 提交不会自动部署到 Wix 或 uCoz。

## 启用 Worker 前的验收项

- [ ] 检查 Cloudflare Worker 源码及实际 URL/路由。
- [ ] CORS 仅允许可信来源。
- [ ] 检查请求体大小、超时、速率限制和错误处理。
- [ ] 不在浏览器代码中放置密钥。
- [ ] 验证 ru/en/zh 和对话中的 locale 连续性。
- [ ] 验证真实任务/活动事件，并移除演示数据。
- [ ] 测试桌面、移动设备和 prefers-reduced-motion。
