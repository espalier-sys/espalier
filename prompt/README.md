# Espalier 产品方向与构建提示词

这套提示词以 Espalier 的新方向为准：建设一个开源核心、可自托管的跨云与自有节点统一控制面。Provider 资源同步、受控操作、观测、MCP/AI 运维和未来的 iPhone 客户端是目标；不能把尚未实现的目标描述成现有功能。

## 决策边界

- 现有 Kubernetes 应用平台是要盘点和迁移的当前基础，不是最终产品范围。
- Provider 能力、组织授权、数据源、同步时间和操作风险要显式建模。不能把 Cloudflare/Vercel 的局部边缘防护能力误当作通用 Provider 资源管理。
- CLI 的真实端到端可用性需要针对具体命令和目标实例验证；构建成功或 `--help` 正常不等于用户流程完整。
- iPhone 是后续完整客户端。先稳定 Web/API/CLI 的公共资源模型和权限，再确定手机覆盖范围。
- 仓库拆分及公开/私有组件边界以后规划。本阶段保持当前仓库和许可证不变，不预先开始拆分；必要版权、许可证和归属声明保留。

## 怎么用

每次给编程代理 [00 总控](00-master.md)、当前阶段文件，以及已审阅的能力地图和前一阶段结果。一次执行一个可验收任务。先查真实实现，再改对应工作；用当前产品行为与目标缺口分开记录。接入外部 Provider 前优先完成本地 mock 和测试资源验证。

| 文件 | 用途 | 依赖 |
| --- | --- | --- |
| [00-master.md](00-master.md) | 产品方向、架构边界、开发和验收约束 | 所有阶段 |
| [01-names.md](01-names.md) | 品牌决策记录 | 已确定 Espalier |
| [02-baseline.md](02-baseline.md) | 当前能力、旧项目残留、目标缺口地图 | 总控 |
| [03-brand.md](03-brand.md) | 品牌、独立构建和发布来源 | 基线、法律声明 |
| [04-design-web.md](04-design-web.md) | Web 控制面的设计系统与用户流程 | 基线 |
| [05-api-auth.md](05-api-auth.md) | Provider/API 契约、凭据、授权和操作追踪 | 基线 |
| [06-ios-foundation.md](06-ios-foundation.md) | SwiftUI 工程、主题、登录、缓存和测试 | API 稳定后 |
| [07-ios-parity.md](07-ios-parity.md) | iPhone 管理范围和验收 | API、iOS 基础 |
| [08-events-push.md](08-events-push.md) | 同步事件、告警、APNs 和跳转 | API、iOS 基础 |
| [09-release.md](09-release.md) | 新实例、Provider 测试、真机和 TestFlight 验收 | 首发能力完成 |
| [10-extensions.md](10-extensions.md) | 核心控制面之后的 AI、IM、Provider 与移动扩展 | 首发反馈 |
| [11-logo.md](11-logo.md) | 已完成的 SVG Logo、使用约束和动效 | 名称与品牌已定 |

最先交付的不是页面数量，而是一条可验证的纵向流程：安全连接一个 Provider、同步资源、查看来源与新鲜度、查看详情/日志或状态，并在授权允许时执行一个有审计的操作。其 Provider 和 MVP 顺序需根据基线审计及用户确认决定。
