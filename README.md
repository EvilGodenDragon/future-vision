# 未来视界 - PC端待办管理软件

## 项目简介

未来视界是一款专为追求高效与专注的职场人士设计的PC端待办事项管理软件。它将任务管理、时间规划、数据可视化完美融合，帮助用户从宏观视角审视目标，从微观角度把控任务。

## 快速开始

### 安装依赖

```bash
cd future-vision
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 功能特性

### 1. 仪表盘
- 今日概览统计
- 近期任务快速访问
- 快捷操作入口
- 励志语录

### 2. 任务管理
- 创建、编辑、删除任务
- 多种优先级设置（低/中/高/紧急）
- 任务状态管理（待办/进行中/已完成）
- 任务筛选和搜索
- 任务关联计划

### 3. 计划中心
- 创建多种类型的计划（年/季/月/周/自定义）
- 计划进度追踪
- 计划关联任务管理
- 计划详情查看

### 4. 日历热力图
- GitHub风格的任务完成热力图
- 按年份查看任务分布
- 悬停查看每日详情
- 年度统计数据

### 5. 专注中心
- 番茄钟计时器
- 专注/短休息/长休息三种模式
- 专注时长自定义
- 今日专注统计
- 任务关联专注

### 6. 数据中心
- 多维度统计数据
- 任务完成趋势图
- 任务分布饼图
- 30天完成趋势
- 复盘建议

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式**: TailwindCSS 3
- **路由**: React Router v6
- **图标**: Lucide React
- **图表**: Recharts
- **日期处理**: date-fns

## 数据存储

所有数据存储在浏览器本地LocalStorage中，支持：
- 数据导出（JSON格式）
- 数据导入（JSON格式）
- 自动保存

## 项目结构

```
future-vision/
├── src/
│   ├── components/     # 公共组件
│   │   ├── layout/    # 布局组件
│   ├── context/        # React Context
│   ├── pages/          # 页面组件
│   ├── types/          # TypeScript类型定义
│   ├── utils/          # 工具函数
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 设计特点

- **深色主题**: 深邃星空风格
- **渐变色彩**: 极光青色 + 星云紫色
- **玻璃态设计**: 半透明卡片 + 模糊效果
- **流畅动效**: 页面切换 + 悬停反馈
- **响应式布局**: PC端优先设计

## 浏览器兼容性

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## License

MIT
