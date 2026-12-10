# A-01 — 伊娃之球

![A-01 — Eva Sphere Signature Key Art](https://static.wixstatic.com/media/f9ecd4_bae92cfa35ed49f8816096725b033f0f~mv2.png)

**品牌主视觉：** [中文使用规范](docs/A01-SIGNATURE-KEY-ART-v1.0_ZH.md) · [RU](docs/A01-SIGNATURE-KEY-ART-v1.0_RU.md) · [EN](docs/A01-SIGNATURE-KEY-ART-v1.0.md)

**能源 · 智能 · 生命**

A-01 是一个长期愿景的公开项目记录：探索以人为中心的韧性生活环境，将建筑、能源系统、数字基础设施、知识保存和 AI 辅助服务结合起来。

> A-01 并不表示这座实体设施已经建成。它记录的是研究、设计探索和逐步实现这一愿景的工作。

**项目主页：** https://vibeshorts.ru/evasphere/  
**A-01 Wix 在线网站：** https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/  
**Eva Sphere 工作空间：** https://evasphere.usite.pro/  
**项目源代码与文档：** https://github.com/mrnoobsky-del/a01-eva-sphere

**语言：** [English](README.md) · [Русский](README_RU.md) · [简体中文](README_ZH.md)

## A-01 当前已批准的数字版本 — Public Experience 9.9 / Digital Twin 4.15.1

- [Public Experience 9.9 源码](digital-twin/eva-sphere-public-experience-9.html)
- [Digital Twin 4.15.1 源码](digital-twin/model.html)
- [界面视觉规范 v1.0（中文）](docs/A01-VISUAL-STANDARD-v1.0_ZH.md) · [俄语](docs/A01-VISUAL-STANDARD-v1.0_RU.md) · [英语](docs/A01-VISUAL-STANDARD-v1.0.md)
- [桌面工作区示意图](docs/figures/A01-VISUAL-01-DESKTOP-WORKSPACE-v1.0.svg) · [移动端工作区](docs/figures/A01-VISUAL-02-MOBILE-WORKSPACE-v1.0.svg)
- [黑白配色](docs/figures/A01-VISUAL-03-MONOCHROME-PALETTE-v1.0.svg) · [首屏构图](docs/figures/A01-VISUAL-04-HERO-COMPOSITION-v1.0.svg) · [字体与组件](docs/figures/A01-VISUAL-05-TYPOGRAPHY-COMPONENTS-v1.0.svg)
- [Wix 公共页面 9.9](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/eva-sphere-public-experience-9.html)
- [Wix 3D 数字孪生 4.15.1](https://headless-dozcbvursgh-storypad9-1409.wix-site-host.com/model.html)

用户已检查 Wix 上发布的 9.9 和 4.15.1，并批准其作为视觉基准。GitHub PR #39 用于同步源码和面板修复；在 PR 被接受之前，main 主分支保持不变。界面仅保留黑白两种主题，3D 场景材质保持原样。

## A-01 数字孪生 — v4.11.3

- [打开 v4.11.3 数字孪生](digital-twin/eva-sphere-a01-v4113-eva-welcome-guided-experience.html)
- [俄文版本说明](digital-twin/README_RU_v4113.md) · [变更记录](digital-twin/CHANGELOG_v4113.md) · [发布说明](releases/v4.11.3/RELEASE-NOTES_RU.md)
- [Eva Welcome 功能规格与验收计划](docs/A01-WELCOME-GUIDED-EXPERIENCE-v0.1_RU.md)
- [保留的上一版本 v4.11.2](digital-twin/eva-sphere-a01-v4112-interaction-hotfix.html)

v4.11.3 保留 v4.11.2 的 Three.js r185 场景、交互修复和自适应面板，并加入五步 Eva Welcome 引导流程。它在原有电影式开场之后显示，可随时跳过，并允许访客选择 L01–L04 的初始探索楼层。最新修正确保电影式开场位于欢迎层之上（z-index 56 对 50），并将 3D 桥接就绪等待限制为最多 100 次、每次间隔 180 毫秒。

静态检查：19 个内嵌 JavaScript 代码块通过 Node.js 语法检查；450 个 HTML ID 无重复。浏览器 WebGL 与真实设备验收仍待完成。120 Hz 是目标，不是实测结果。

## 项目状态

A-01 正在作为概念和数字孪生项目持续开发。部分界面和文档已有软件原型；实体建筑及其基础设施尚未建成或投入运行。

| 方向 | 状态 |
|---|---|
| A-01 数字工作空间 | 原型 / 开发中 |
| 项目文档 | 持续完善的工作材料 |
| 建筑综合体 | 概念 |
| 能源与工程系统 | 研究和初步概念 |
| EVA CARE 与 AI 服务 | 愿景 / 开发方向 |
| 自主基础设施 | 长期概念；需要人工治理 |

## 项目原则

- 以人为中心：技术应支持人的尊严、福祉和可及性。
- 可持续传承：知识、治理和责任交接应使项目能够长期发展。
- 避免单点依赖：重视可迁移性、备份、人工后备和技术供应商韧性。
- 负责任的自主性：财务、关键基础设施、安全和影响权利的决策必须有人类监督。
- 诚实标注状态：明确区分原型、概念、研究、计划和已验证部署。
- 关怀不能替代专业人员：EVA CARE 应帮助人们联系人工支持和合格服务，而不是取代它们。

## A-01 LUNA — 月球研究分支

- [A-01 LUNA — 月壤防护模块化月球栖居舱（中文）](lunar/README_ZH.md)
- [English concept brief](lunar/README.md)
- [Русская концептуальная записка](lunar/README_RU.md)

A-01 LUNA 是独立研究概念，探索围绕标准栖居模块部署和维护机器人施工的月壤防护系统。它不是 NASA 设计或 NASA 背书。项目说明 NASA Moon Base Challenge 的学生参赛条件、作者身份要求及技术验证缺口。GitHub 发布不等于正式竞赛报名或提交。

## 数字孪生与技术资料

- [A-01 v3.5.0 — 中庭、观景廊与分区声学（英文文档）](digital-twin/README_v350.md)
- [A-01 Sphere Standard v0.1](standards/A01-SPHERE-STANDARD-v0.1.md)
- [模块化系统研究](architecture/modular-systems-research-v0.1.md)

## A-01 楼层结构与天花系统

- [交互式 Floor & Ceiling Engineering v0.1 模块](engineering/a01-floor-ceiling-engineering-v0.1.html)
- [工程说明与验证关口](architecture/A01-FLOOR-CEILING-ENGINEERING-v0.1.md)

该模块探索 L00–L04 的地面饰层、承重楼板与梁、机电夹层、声学层及下层天花。它分别展示湿区、绿色露台、中庭环廊、地面接触式楼板和穹顶下顶层等方案。可编辑厚度仅为演示占位值，不是工程设计尺寸；数字孪生场景单位尚未校准为米。

## 安全、工程与治理

本仓库中的工程数值和系统描述均为初步概念，除非另有明确说明。它们不是施工文件、认证工程计算、专家意见、许可或安全证明。实体实施需要合格专业人员、场地专项研究、法规审查、独立验证和适当的人类治理。

AI 系统不得对关键基础设施、财务、应急响应或影响权利的决策拥有不受监督的权限。

## 贡献与许可

欢迎提供有证据支持的想法、修正、研究来源和技术审查。提交外部代码或设计前，请先确认许可证和贡献条款。

当前仓库尚未授予开源许可证。公开可见不等于自动允许使用、修改或再分发项目材料。请勿提交密码、API 密钥、个人数据、私人消息或生产环境机密。


## A-01 v3.6.0 集成数字孪生 — AIR-01 自主大气系统

- [打开 v3.6.0 3D 模型](digital-twin/eva-sphere-a01-v360-air-01-life-support.html)
- [English documentation](digital-twin/README_v360.md) · [Русская документация](digital-twin/README_RU_v360.md) · [简体中文说明](digital-twin/README_ZH_v360.md)
- [AIR-01 工程概念](lunar/air-01/README_ZH.md)

v3.6.0 将月球 AIR-01 大气子系统加入可选择的 3D 工程对象：外部 MRE 月壤资源处理、洁净 ECLSS 设备、气体调质、储存以及独立的 O₂ / CO₂ 回流 / 水分配管线。场景包含四种显示模式和四人初步质量平衡数据。这只是软件可视化概念，没有连接真实设备或遥测，几何尺寸未校准，也未进行实体或安全验证。JavaScript 语法检查已通过；真实 WebGL 浏览器漫游仍未完成。

## A-01 无障碍通用设计与家庭关怀

- [简体中文标准 v0.1](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.zh.md)
- [Русская версия](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.md) · [English version](standards/A01-UNIVERSAL-ACCESSIBILITY-v0.1.en.md)

文件涵盖各楼层连续无台阶路线、电梯与自动扶梯、通用卫生间和淋浴、家庭照护室、导向、感官舒适、运营及疏散。法规尺寸仅在适用时作为参考最小值；本项目标准不是施工文件，也不构成合规证明。

## A-01 v3.7.0 集成数字孪生 — 人文舒适工程

- [打开 v3.7.0](digital-twin/eva-sphere-a01-v370-human-comfort-engineering.html)
- [Русская документация](digital-twin/README_RU_v370.md) · [English documentation](digital-twin/README_v370.md) · [简体中文说明](digital-twin/README_ZH_v370.md)
- [变更记录](digital-twin/CHANGELOG_v370.md) · [工程说明](architecture/A01-HUMAN-COMFORT-ENGINEERING-v0.1.md)

v3.7.0 保留包含 AIR-01 的 v3.6.0，并在集成导航中增加“舒适”入口。内嵌工作区涵盖无台阶交通、电梯与辅助自动扶梯、通用卫生间和淋浴、家庭照护、给排水分流、楼层/天花概念及疏散。垂直剖面为交互式 SVG 示意图，不是新的 Three.js 空间几何；工程计算、比例校准和真实设备验证尚未完成。v3.6.0 原文件单独保留。


## A-01 v3.8.0 — Axiom 启发式内部空间模型

- [打开交互式 3D 内部空间模型](digital-twin/eva-sphere-a01-v380-axiom-inspired-interior-blockout.html)
- [Русская документация](digital-twin/README_RU_v380.md) · [English](digital-twin/README_v380.md) · [简体中文](digital-twin/README_ZH_v380.md)
- [更新日志](digital-twin/CHANGELOG_v380.md) · [架构研究](architecture/A01-AXIOM-INTERIOR-BLOCKOUT-v0.1.md)

这是 v3.7.0 数字孪生的独立 Three.js 配套场景，探索中央中庭、环形走廊、公共/居住/家庭区域、连桥、电梯井示意和服务路线。它已加入数字孪生索引，但尚未合并到 v3.7.0 主场景。场景单位未按米标定，不代表工程或安全计算。


## A-01 X v0.3.0 — Sphere Intelligence 与人体舒适

- [版本概览（中文）](releases/a01-x-v0.3.0/README_ZH.md) · [RU](releases/a01-x-v0.3.0/README_RU.md) · [EN](releases/a01-x-v0.3.0/README.md)
- [谜题驱动设计方法](releases/a01-x-v0.3.0/DESIGN-METHOD_ZH.md) · [Sphere Intelligence 技术规范](releases/a01-x-v0.3.0/SPHERE-INTELLIGENCE-SPEC_ZH.md) · [13 小时测试协议](releases/a01-x-v0.3.0/13-HOUR-TEST_ZH.md)
- [参考资料](releases/a01-x-v0.3.0/REFERENCES.md) · [JSON Schema](releases/a01-x-v0.3.0/riddle.schema.json) · [发布说明](releases/a01-x-v0.3.0/RELEASE-NOTES_ZH.md)

v0.3.0 是纯文档研究规范，说明球体如何减少可避免的人体负担并支持恢复；尚未连接真实建筑设备，也没有证明 13 小时的实体舒适性。


## A-01 X 感知桥接 — Living Perception Loop v0.2

- [v0.2 发布说明（简体中文）](releases/a01-x-sensory-bridge-v0.2/README_ZH.md) · [RU](releases/a01-x-sensory-bridge-v0.2/README_RU.md) · [EN](releases/a01-x-sensory-bridge-v0.2/README.md)
- [Living Perception Loop 架构（俄文）](architecture/A01-X-LIVING-PERCEPTION-LOOP-v0.2.md)
- [观测数据 JSON Schema](schemas/a01-x-sensory-observation-v0.2.schema.json) · [示例](schemas/a01-x-sensory-observation-v0.2.example.json)
- [感知事件 JSON Schema](schemas/a01-x-perception-event-v0.2.schema.json) · [事件链示例](schemas/a01-x-perception-event-v0.2.example.json)
- [v0.1 架构](architecture/A01-X-SENSORY-BRIDGE-v0.1.md)

v0.2 定义了类型化传感器数据、身体与房间坐标关联、时间同步、独立的媒体权限，以及从观测到验证的可追溯事件链。本版本仅为文档与集成协议，尚未连接真实 Android-01 运行时或感知端点。