# Espalier Logo 与动态标识实现

Logo 已完成，现有文件位于 `brand/espalier/`。后续品牌接入、应用和文档改造直接使用这些母版，不再重新发明形体。产品内 Logo 资产使用 SVG。GitHub 组织头像使用单独导出的无文字 PNG。

## 最终形

Espalier 继承 Espalier 的连续厚带、四向编织节奏和高对比负空间，去掉内部四个独立节点，让单一编织轮廓成为全部识别。静态版以纸张白或墨色为主，强调版才使用冷青到薄荷的渐变。图形不得加入字母、通用轨道圆环、独立粒子、花瓣、额外节点、锋利端点或硬折角。

所有可见元素必须平滑。轮廓、负空间、渐变过渡和旋转轨迹都保持连续曲率。`prefers-reduced-motion` 下停用旋转，并直接显示完整静态标识。动画只用于启动和单次操作反馈。360° 版本只旋转一次，结束后停在静态标识，不循环旋转。

## SVG 清单

- `brand/espalier/espalier-mark-on-dark.svg` 用于墨色表面。
- `brand/espalier/espalier-mark-on-light.svg` 用于浅色表面。
- `brand/espalier/espalier-icon.svg` 用于需要圆角方块的 Web 和产品入口。
- `brand/espalier/espalier-app-icon.svg` 用于由 Apple 或其他平台自动裁切圆角的 App 图标。
- `brand/espalier/espalier-lockup-on-dark.svg` 和 `brand/espalier/espalier-lockup-on-light.svg` 用于横向品牌组合。
- `brand/espalier/espalier-mark-mono-white.svg` 和 `brand/espalier/espalier-mark-mono-black.svg` 用于单色输出。
- `brand/espalier/espalier-mark-360.svg` 用于启动和操作等待状态。
- `brand/espalier/espalier-github-avatar.png` 是 1024 × 1024 的 GitHub 组织头像。

## 使用约束

保持原始宽高比，不拉伸、裁切或重新描边。App 图标使用满幅方形 SVG，由平台应用自己的平滑图标遮罩。Web 图标使用已经包含圆角的 `espalier-icon.svg`。横向组合不要单独移动字标，再导出时仍须保留 SVG 母版。

## 将来替换

品牌接入阶段替换 Web、官网、文档、邮件、登录页、安装器和 iPhone 资源时，先核对各目标目录的尺寸与主题变体，再把对应 SVG 放入正常资源路径。删除旧 Espalier 标识时保留法律要求的来源和版权说明。品牌改动通过真实导航、登录页、启动画面和部署反馈验证，不以品牌展示页代替产品验收。
