# A-01 v4.15.1 — 验收计划

## 构建状态

- 候选文件：digital-twin/eva-sphere-a01-unified-v4151.html
- 基础版本：v4.15.0 集成候选版，合并 Public Experience 9.7 与 v4.14.2 数字孪生。
- 对照基线：main 分支中的已发布版本 v4.14.2。
- 状态：集成候选版，尚未获准用于生产环境。

## v4.15.1 的变更

- 创建独立副本；未覆盖 v4.14.2 和原始 v4.15.0。
- 将构建元数据更新为 4.15.1。
- 明确 Three.js r185 和媒体资源仍依赖外部网络。
- 将 canonical 与 Open Graph 地址设为 VibeShorts 项目入口。
- 从平台中立核心中移除 Wix business setup bootstrap。
- 暂时保留 Wix 托管的图片与数据链接，待迁移和验证后再处理。
- 添加自动化 DOM、JavaScript、Chromium 导航、五个模块挂载、返回导航和移动端横向溢出检查。

## 最近一次已验证 CI

PASS — [Chromium 自动验收运行](https://github.com/mrnoobsky-del/a01-eva-sphere/actions/runs/47812065321)，提交 e7d89a07d5b230a3dee2b7c5f0a8002c144a24cc。

- 441 个有效 DOM ID 均唯一；19 个内嵌脚本语法检查通过；无 iframe/srcdoc。
- 首页 CTA、五个内嵌模块和返回导航均通过。
- WebGL canvas 与 WebGL2 context 成功创建。
- 桌面 1440×1000、移动端 390×844 均无横向溢出。

随后已加强验收条件：应用控制台错误或 WebGL2 缺失都会使测试失败；新一轮检查正在进行。真实设备与性能测试仍为 NOT TESTED。

## 验收边界

自动化测试不能证明 60/90/120 FPS、真实 iOS/Android 设备表现、长时间运行的内存稳定性、完整离线能力、WCAG 全面符合性或实体工程安全。以上项目需要独立证据、真实设备测试或专业审查。

状态仅使用 PASS、FAIL、NOT TESTED 或 BLOCKED。工作流尚未成功完成时，状态必须保持 NOT TESTED。
