# A-01 v4.15.1 — 发布说明

- 基于 v4.15.0 统一版本创建独立的平台中立副本。
- 将构建元数据和标识更新为 4.15.1。
- 从核心代码中移除 Wix business setup bootstrap。
- 将 canonical/Open Graph 地址设为 VibeShorts /evasphere/ 项目入口。
- 在完成迁移验证前保留外部媒体和数据资源。
- 添加 HTML DOM、内嵌 JavaScript 语法、Chromium 导航、五个内嵌模块及移动端横向溢出的自动化检查。

Chromium 自动验收已在提交 e7d89a07d5b230a3dee2b7c5f0a8002c144a24cc 通过：441 个唯一 DOM ID、19 个脚本语法检查通过、五个内嵌模块、WebGL2，以及 390×844 移动端无横向溢出。随后加强了应用控制台错误和 WebGL2 必须存在的检查；新一轮测试正在等待结果。

状态：集成候选版，尚未获准用于生产环境。本版本尚未验证 WebGL、性能、真实移动设备、离线运行或实体工程。
