# ThreadWave 落地页教程

## 📚 项目简介

这是一个**教学示例仓库**，演示如何使用 **Vibe Coding**（AI 辅助编程）方式，**不写一行代码**制作出一个现代化、炫酷的产品落地页。

本项目是 ThreadWave（X.com 自动化工具）落地页的完整源码，展示了如何通过与 Claude Code AI 助手协作，从零到一完成整个网站的设计与开发。

## ✨ 项目特色

- 🎨 **玻璃态导航栏** - 半透明毛玻璃效果，悬浮在页面顶部
- 🌊 **Dither 动态背景** - 使用 React Bits 实现的粒子动画背景
- 📊 **对比卡片展示** - Before/After 数据对比，直观展示产品价值
- 📱 **完全响应式** - 适配所有设备尺寸，移动端体验优秀
- 🎯 **转化率优化** - 多处 CTA 按钮，双邮件收集表单

## 🛠 技术栈

- **框架**: Next.js 15.3 (App Router)
- **前端**: React 19 + TypeScript
- **样式**: TailwindCSS v4 + shadcn/ui 组件
- **邮件服务**: Resend API
- **图标**: Lucide React
- **通知**: Sonner Toast
- **字体**: Geist Sans & Geist Mono

## 🚀 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm run start
```

### 环境变量配置

创建 `.env.local` 文件，添加以下配置：

```
RESEND_API_KEY=your_resend_api_key
RESEND_EMAIL_DOMAIN=your_verified_domain
```

## 📖 重要文档

### CLAUDE.md
位置：`/CLAUDE.md`

**用途**：为 Claude Code AI 助手提供的项目指南文档

**包含内容**：
- 产品设计与营销策略
- 技术实现细节
- 代码结构说明
- 转化率优化策略
- 关键文件和函数说明

### plan.md
位置：`/plan.md`

**用途**：完整的落地页改版计划文档

**包含内容**：
- 详细的任务分解（10 个主要任务）
- 每个任务的交付物和测试方法
- 实现步骤和依赖关系
- 成功指标定义

## 🎓 学习要点

通过本项目，你可以学习到：

1. **Vibe Coding 工作流程**
   - 如何与 AI 助手有效协作
   - 通过自然语言描述需求
   - AI 辅助完成代码实现

2. **现代落地页设计模式**
   - 深色主题设计原则
   - 玻璃态效果实现
   - 数据可视化展示
   - 转化率优化技巧

3. **Next.js 项目结构**
   - App Router 使用方式
   - 服务端组件和客户端组件
   - API Routes 实现
   - 静态资源管理

4. **组件化开发**
   - shadcn/ui 组件集成
   - 自定义组件开发
   - 响应式布局技巧

## 📁 项目结构

```
src/
├── app/
│   ├── api/resend/waitlist/route.ts  # 邮件列表 API
│   ├── favicon.ico                   # 网站图标
│   ├── globals.css                   # 全局样式
│   ├── layout.tsx                    # 根布局 + SEO
│   └── page.tsx                      # 主落地页
├── components/ui/                    # UI 组件库
│   ├── button.tsx
│   ├── input.tsx
│   ├── Dither/                       # Dither 背景组件
│   └── ...
├── images/                           # 图片资源
│   ├── X-white.svg
│   └── ...
└── lib/
    └── utils.ts                      # 工具函数
```

## 🎯 核心功能

### 1. 邮件收集
- 两个独立的邮件表单（Hero 区域 + 底部 CTA）
- 表单验证和错误处理
- 成功/失败消息提示
- 邮件通知到项目所有者

### 2. 响应式设计
- 移动优先的设计策略
- 自适应的卡片布局
- 动态字体大小调整
- 触摸友好的交互元素

### 3. 视觉效果
- Dither 粒子背景动画
- 卡片悬停 3D 效果
- 平滑的过渡动画
- 玻璃态毛玻璃效果

## 💡 Vibe Coding 示例

本项目的所有代码都是通过与 Claude Code 对话生成的，例如：

**用户**: "给导航栏添加玻璃态效果，固定在顶部，圆角设计"

**Claude Code**: 自动修改 CSS 类，添加 backdrop-filter、半透明背景、圆角等样式

**用户**: "卡片太大了，需要缩小以适应视口"

**Claude Code**: 调整卡片尺寸、间距、响应式断点

整个开发过程无需手写代码，只需要清晰地描述需求和期望的视觉效果。

## 🌟 设计亮点

1. **对比展示** - Before/After 卡片直观展示产品价值
2. **信任信号** - 多处强调"无需信用卡"、"锁定最低价"
3. **紧迫感** - "限量名额"、"即将推出"营造稀缺性
4. **社交证明** - 创作者署名和社交媒体链接
5. **清晰 CTA** - 显眼的行动号召按钮，引导用户注册

## 📄 许可证

本项目仅供学习参考使用。

## 👤 作者

Runkun Miao ([@_rain_miao_](https://x.com/_rain_miao_))
雨人儿([@雨人儿](https://xhslink.com/m/4LqaerY3N24))
微信：雨人儿
<img src="public/wechat.PNG" alt="微信二维码" width="33%" />

## 教程
<img src="public/tutorial.PNG" alt="教程链接" width="33%" />