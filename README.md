# 入库单查询打印系统

这是一个基于 Vue 3 + Vite + Electron 的桌面端应用，主要用于查询入库单信息、查看明细并进行打印。项目当前聚焦于“应付单打印”与“入库单查询/标识卡打印”两类业务场景，适合部署在企业内网环境中使用。

## 项目简介

系统提供以下核心能力：

- 查询外购、委外、产品三类入库单信息
- 查看单据详情并支持弹窗预览
- 支持打印应付单、入库单及附件内容
- 生成并打印物料周转标识卡，包含条码和二维码
- 以 Electron 形式打包为桌面应用，支持自定义窗口标题栏与常用操作

## 技术栈

- 前端框架：Vue 3
- 构建工具：Vite 4
- 桌面端：Electron 20
- 路由：Vue Router 4
- 状态管理：Pinia
- UI 组件：Element Plus
- 样式：UnoCSS + SCSS
- 相关依赖：axios、dayjs、jsbarcode、qrcode.vue、vue3-print-nb

## 项目结构

```text
.
├─ electron/                # Electron 主进程与预加载脚本
├─ build/                   # Vite / Electron 构建相关脚本与插件
├─ public/                  # 静态资源
├─ src/
│  ├─ assets/               # 图片、媒体资源
│  ├─ components/           # 公共组件（打印弹窗、搜索条件、条码等）
│  ├─ hooks/                # 自定义 Hook
│  ├─ plugins/              # 第三方插件注册
│  ├─ router/               # 路由配置
│  ├─ store/                # Pinia 状态
│  ├─ utils/                # 工具函数与请求封装
│  └─ views/                # 页面视图
├─ output/                  # 打包产物目录
└─ package.json             # 项目脚本与依赖
```

## 环境要求

- Node.js 16+（推荐 18+）
- pnpm
- 可访问的后端接口服务

## 安装依赖

```bash
pnpm install
```

## 配置环境变量

项目使用 Vite 环境变量控制端口和接口地址。可在项目根目录创建或修改 `.env`：

```env
VITE_APP_TITLE = '入库单查询'
VITE_PORT = 3100
VITE_APP_GLOB_BASE_API = 'http://your-api-host/api'
```

说明：

- `VITE_APP_GLOB_BASE_API` 用于配置后端接口地址
- 若未配置，前端请求会走代码中默认的接口逻辑，请根据实际环境调整

## 开发运行

### 运行 Web 页面

```bash
pnpm dev
```

访问：

```text
http://localhost:3100
```

### 运行 Electron 桌面应用

```bash
pnpm electron:serve
```

该脚本会同时启动 Vite 开发服务和 Electron 主进程，适合开发调试。

## 构建与打包

### 构建 Web 产物

```bash
pnpm build
```

### 打包 Electron 应用

```bash
pnpm electron:build
```

打包产物会输出到 `output/` 目录。

## 主要功能说明

### 1. 应付单打印

- 在首页的“应付单列表”中可按单号或日期范围批量发起打印
- 打印前会拉取对应的打印数据，并在弹窗中生成可打印内容

### 2. 入库单查询

- 支持外购、委外、产品三类入库单查询
- 点击列表中的操作按钮可打开详情弹窗
- 弹窗内可查看单据信息并进行打印

### 3. 标识卡打印

- 通过条码与二维码生成物料周转标识卡
- 支持打印样式优化，适配标签打印场景

## 备注

- 当前项目依赖企业内网接口，若后端服务不可用，应用会提示错误并退出
- 打印功能依赖本机打印环境与浏览器/系统打印服务配置
- 如需二次开发，建议优先查看 `src/views/` 与 `src/components/` 下的相关页面与组件

## 相关脚本

```bash
pnpm dev              # 启动开发服务器
pnpm electron:serve   # 启动 Electron 开发环境
pnpm build            # 构建前端产物
pnpm electron:build  # 构建并打包 Electron 应用
```
