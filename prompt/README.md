# Espalier 构建提示词

这是一套供编程代理逐阶段执行的提示词。产品以 Espalier 为底座，用户可在 Web 和 iPhone 上部署、配置和运维站点，并使用现有的个人设计系统。

## 已确认的范围

- 手机首发只做 iPhone，采用 SwiftUI 作为建议技术栈。Android 以后单独决定。
- 第一次安装是全新实例，无需接管已有 Espalier 的数据、域名或工作负载。
- 手机先管理部署在本平台中的站点。外部站点及第三方部署平台作为后续范围。
- 手机目标是能管理大部分资源的完整控制台，分批交付功能对照表中的工作。
- Espalier 是最终产品名。GitHub 组织为 `espalier-sys`，主仓库为 `espalier-sys/espalier`。同仓使用 `apps/mobile` 作为 iPhone 源码路径。
- Logo 母版和 GitHub 头像已完成。正式产品域名和 App Store 标识仍需单独确认。
- 设计源位于 `~/Developer/design-system`。仓库相对路径以 Espalier 根目录为准，CI 通过固定版本的设计产物构建。

## 怎么用

每次给编程代理 [00 总控](00-master.md)、当前阶段文件，以及已经审阅的功能对照表与前一阶段结果。一次执行一个可验收的任务。命名文件保留为决策记录，示例目录和域名只有在对应阶段验证后才写入产品。仓库接到外部工具前，先在本地和测试资源上完成可执行部分。

| 文件                                         | 用途                                       | 依赖                       |
| -------------------------------------------- | ------------------------------------------ | -------------------------- |
| [00-master.md](00-master.md)                 | 项目约束、执行方式、交接                   | 所有阶段共同使用           |
| [01-names.md](01-names.md)                   | 品牌候选、筛选及使用规范                   | 可与基线并行               |
| [02-baseline.md](02-baseline.md)             | Fork 基线、测试实例、能力地图              | 总控                       |
| [03-brand.md](03-brand.md)                   | 统一品牌、独立构建和发布来源               | 基线、已定品牌             |
| [04-design-web.md](04-design-web.md)         | 个人设计系统、Web 控制台、官网、文档和扩展 | 基线，品牌可并行           |
| [05-api-auth.md](05-api-auth.md)             | Web/iOS 共用契约、设备登录、权限及操作追踪 | 基线                       |
| [06-ios-foundation.md](06-ios-foundation.md) | SwiftUI 项目、主题、导航、网络、缓存和测试 | 基线，可先用 fixture       |
| [07-ios-parity.md](07-ios-parity.md)         | 手机管理范围、交互和验收场景               | 05、06 分批联调            |
| [08-events-push.md](08-events-push.md)       | 前台事件、APNs、通知中心与跳转             | 05、06，和 07 并行         |
| [09-release.md](09-release.md)               | 全新部署、真机验收、TestFlight 和运维      | 首发功能完成               |
| [10-extensions.md](10-extensions.md)         | 手机附属功能后续提示词                     | 首发反馈与授权             |
| [11-logo.md](11-logo.md)                     | 已完成的 SVG Logo、使用约束和 360° 动效    | 名称方向已定，可与品牌并行 |

最早的纵向验收包含登录、从 Git 部署、访问域名、查看日志、回滚并确认状态。随后加入 APNs 与其他管理能力。测试环境与 TestFlight 分发属于不同里程碑。
