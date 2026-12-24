# 全新安装、真机验收和 TestFlight 提示词

准备一个与生产隔离的 Espalier 控制面测试实例，连接专用测试 Provider 账号和测试节点，再进行 Web、CLI 与后续 iPhone 联合验收。依据 [03](03-brand.md) 的构建来源、[02](02-baseline.md) 的能力表、[07](07-ios-parity.md) 的覆盖情况与 [08](08-events-push.md) 的通知测试。测试发布所需域名、Provider sandbox、Apple Team、签名和测试账号由用户提供或确认；不得用生产 Provider 凭据做验收。仓库/产品组件的拆分与商业分发另行规划，不在此阶段更改。

## 安装与运维

1. 评估控制面自己的运行依赖及当前 Kubernetes 安装路径；另行记录 Provider 外连、Webhook、API 限流、密钥加密、同步恢复、日志/指标与 APNs 出站要求。测试先用隔离实例和 Provider sandbox。
2. 安装当前服务器并连接测试 Provider/节点，记录版本、校验值、授权范围和健康检查。验证资源发现、初始与增量同步、错误恢复、CLI/API 操作和审计；明确哪部分依赖当前 Kubernetes PaaS。
3. 演练控制面备份/恢复，并检查 Provider 授权撤销、重新连接、同步游标恢复和资源重新关联。区分控制面恢复、外部 Provider 的资源操作和 Kubernetes 应用回滚。
4. 多环境配置独立保存。iPhone 发行前验证账号/实例隔离、Provider 凭据安全、Apple 登录回调、APNs 和测试资源访问。把 Web、API、CLI 和 iPhone 的发布顺序写成可重演步骤。

## iPhone 分发

- 确认 iOS deployment target、bundle ID、Associated Domains 或已验证的回调方案、APNs entitlement、Xcode CI 签名与 App Store Connect 显示信息。写清推送、相机/相册等实际用到的权限提示，以及隐私标签和软件许可引导。根据 Apple 当前要求处理审核访问所需的测试环境。
- 先保存模拟器构建与单测结果。随后真机安装，连接测试实例并完成联合场景。验证 App 启动和前后台、推送、起始登录、退出和错误证书处理。准备可分发 archive，并记录 build number、服务端版本和实际目标设备。
- 获得已授权的发布目标后执行 TestFlight 上传，记录构建状态和测试范围。Apple 凭据或流水线权限阻塞时，交付可签名的工程、需要的外部字段、可复跑命令和已通过结果。

## 发布验收场景

- 用隔离测试实例连接至少一个 sandbox Provider 和一台测试节点，分别以只读和可操作角色查看 Provider 连接及资源清单。验证同名资源、来源、同步时间与状态。
- 制造 Provider 同步失败及一项资源操作失败，验证实时更新、通知、错误解释和审计。确认恢复后从 API 读到真实最终状态。
- 核对功能对照表中每项发布能力及其 Provider 限制；只读身份、撤销连接/会话、切换组织和实例、限流、错链场景同样纳入。
- 弱网重复提交、同步中断恢复、推送重复和 API 版本差由实测得到可解释的结果。最终发布记录列出未覆盖的 Provider、设备、能力、配置和后续验证。
