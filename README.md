# 掌上星布谷地 · 星布谷地工具箱

一个参考 `blog.buyan.me` 花卉工具结构重新实现的纯静态网站，包含花卉培养、菜谱查询、友邻备忘、星海地图四个分区。

**当前数据**：收录 14 个花种、93 种花色（42 种初始色）、51 条杂交/自交配方。87 张花色图为布谷工具箱的透明底 WebP（256×256，覆盖 13 个花种），牵牛花 6 种暂用自动生成的 SVG 图标。数据来源：`E:\qq\星布谷地花.xlsx` 的「花杂交配方表（13/32）」工作表；图片来自 `bugu.nsun200512.cc` 的鲜花培育数据。工具箱部分包含 161 道菜谱（149 张本地菜品图）、10 位友邻、3 张星海地图、43 个点位、181 种物种。

功能：

- **花卉培养**：花卉图鉴、今日可培育、我的收集三个子项目
  - **花卉图鉴**：按收集状态、分类、品质、资料完整度、花种筛选，支持全局搜索（含旧名别名）
  - **花种培育树**：按品质分层展示亲本关系，自动绘制连接线
  - **花色详情**：获取途径、培育配方、完整回溯路径、配方反查、同花种花色、图鉴编号
  - **今日可培育**：根据已拥有花色自动计算亲本齐全的组合
  - **我的收集**：进度条、按花种/品质统计、JSON 导入导出
- **菜谱查询**：161 道公测菜谱，按炒菜/炖菜/烧烤/汤羹/甜点/饮品/炸物/主食/奇迹盛宴/秘制菜分类
  - 搜索菜名、食材、厨具、效果、介绍，按厨具、类型、效果、制作收藏和资料完整度筛选
  - 详情面板展示厨具、力气、特殊效果、食材数量、菜品特征和料理介绍
  - 每道菜可标记「是否已制作收藏」，列表显示勾选标记，记录保存在当前浏览器
  - 管理员编辑模式：多选食材、特征和效果，填写厨具、类型、品质、等级与介绍，保存到 Supabase
- **友邻备忘**：来源地、生日、职业、喜爱/好感/反感、介绍与条目详情
- **星海地图**：3 张地图点位、按物种大类查看、搜索、缩放平移
- **反馈板**：不用登录，匿名或用昵称留言；支持点赞、标记「急」、按状态筛选，管理员可公开回复并标记未解决 / 在解决 / 已解决
- **全站工具条**：工具箱、花卉培养、菜谱查询、友邻备忘、星海地图、反馈在所有页面可见
- **在线编辑**：管理员登录后直接点页面文字修改，保存到 Supabase，所有访客刷新可见

没有框架、没有构建步骤。收集进度存在浏览器 `localStorage` 里；可编辑文字存在 Supabase，由管理员登录后写入。

---

## 本地预览

### 方式一：直接打开

双击 `index.html` 即可。所有页面均为前端渲染，直接以 `file://` 打开也能用。

### 方式二：本地静态服务器（推荐）

需要 Node.js 18+：

```bash
cd flower-atlas
node server.mjs
```

然后访问 <http://localhost:5173>。默认端口可以用环境变量修改：

```bash
# Windows PowerShell
$env:PORT=8080; node server.mjs

# macOS / Linux
PORT=8080 node server.mjs
```

---

## 部署

当前线上地址：<https://lilinza.github.io/flower-atlas/>

仓库：<https://github.com/lilinza/flower-atlas>

### GitHub Pages（当前使用）

1. 把 `flower-atlas` 里的文件推到仓库根目录的 `main` 分支
2. Settings → Pages → Source 选择 `Deploy from a branch`，分支选 `main` / 根目录
3. 等待 GitHub Pages 构建完成，访问 `https://<用户名>.github.io/<仓库名>/`

站点使用 hash 路由（`#/flower/...`），不需要配置 404 回退。

### Cloudflare Pages

Cloudflare Pages 也可以部署，但 `*.pages.dev` 和 `*.workers.dev` 在中国大陆网络经常打不开，成品站点可能无法访问。除非绑定自己的域名，否则不建议作为主站。

1. 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload assets
2. 把 `flower-atlas` 整个文件夹拖进去
3. 完成。会得到一个 `*.pages.dev` 域名，可绑定自己的域名

### Netlify / Vercel

直接拖拽 `flower-atlas` 文件夹到 Netlify Drop，或在 Vercel 里选择 “Other” 静态项目，无需构建命令，输出目录填 `.`。

---

## Supabase 内容与管理员

可编辑文字存放在 Supabase 的 `site_content` 表，管理员白名单在 `site_admins` 表。

- 前端配置：`data/supabase-config.js`（`url` + publishable key，可以公开）
- SQL 初始化：`supabase/schema.sql`
- 管理员登录：网站右下角「管理员登录」
- 管理员账号：`1141578303@qq.com`
- 权限：所有人都能读 `site_content`，只有 `site_admins` 里的用户能写

编辑后的内容会写入 `site_content`，所有访客刷新后看到同一份内容，不需要重新部署。新增页面、花种、图片等功能仍然需要改代码并重新部署。

菜谱的结构化修改单独保存在 `site_content` 的 `recipes.overrides`（JSON 字符串）里，按菜谱 ID 覆盖名称、分类、食材、厨具、效果、特征和介绍；没有覆盖的字段继续使用 `data/recipes.js` 的默认值。

反馈板没有使用登录体系，数据保存在 MantleDB 的公开 JSON 端点（`assets/toolbox.js` 里的 `FEEDBACK_URL`）。任何访客都能读取和提交；管理员状态与回复按钮只在前台登录管理员后显示。若反馈量变大，建议迁移到 Supabase 的独立反馈表并加更严格的写入策略。

---

## 替换成你自己的数据

只需要编辑 **`data/flowers.js`** 一个文件。页面会自动读取并重新生成全部内容。

### 站点信息

```js
window.SITE_CONFIG = {
  siteName: "掌上星布谷地",           // 站点名
  subtitle: "星布谷地工具箱",         // 副标题
  tagline: "同种相邻，每日浇水，等一朵新颜色。",
  dataVersion: "配方表 13/32 · v1.0",  // 页脚显示
  updatedAt: "2026-12-08",            // 资料更新日期
  storageKey: "flower-atlas-progress-v1" // 换数据后建议改版本，避免旧进度串数据
};
```

### 花种 species

```js
{
  id: "violet",             // 唯一 ID，用于链接与归类
  name: "紫罗兰",
  category: "星海花种",      // 常驻花卉 / 赛季限定 / 星海花种 …
  color: "#8163c4",         // 花瓣颜色（自动绘制图标用）
  accent: "#f3d9a4",        // 花心颜色
  shape: "round",           // round 圆瓣 / lily 长瓣
  note: "花种说明，可为空",
  image: ""                 // 可选：自定义图片地址，例如 "images/violet.png"
}
```

### 花色 flowers

```js
{
  id: "lily-001",            // 唯一 ID，配方里靠它引用
  number: 1,                  // 图鉴编号（001–093）
  speciesId: "lily",          // 所属花种 ID
  name: "白百合",
  quality: "common",          // common（白色）/ blue（蓝色）/ purple（紫色）/ gold（金色）
  color: "#f4f0e2",
  accent: "#e7c56f",
  initial: true,              // 是否初始花色
  acquisition: "初始花色，可直接获得。",
  note: "",                   // 可选备注
  source: "星布谷地花卉杂交配方表 13/32", // 资料来源
  image: "./assets/flowers/lily-001.webp", // 可选，自定义图片地址
  recipes: []                 // 初始花色留空数组
}
```

有配方的花色这样写：

```js
recipes: [
  {
    type: "cross",                        // cross 杂交
    parents: ["violet-purple", "violet-pink"],
    note: "两色相邻种植即可尝试。"         // 可选
  }
]
```

自交：

```js
recipes: [
  {
    type: "self",                         // self 自交
    parents: ["lily-green"],
    note: ""
  }
]
```

- 一个花色可以有多个配方，详情页会全部展示；培育树里用第一条配方连线。
- 还没有可靠配方：`initial: false` + `recipes: []`，页面自动显示「配方待补充 / 亲本未知」。
- 配方里的亲本 ID 写错时，该亲本会被忽略；不会导致页面报错。

### 修改品质 / 分类

```js
qualities: [
  { id: "common", label: "白色", order: 0 },
  { id: "blue",   label: "蓝色", order: 1 },
  { id: "purple", label: "紫色", order: 2 },
  { id: "gold",   label: "金色", order: 3 }
],
categories: ["常驻花卉", "赛季限定", "星海花种"]
```

品质的 `id` 同时用于 CSS 配色。新增品质时，在 `assets/app.css` 里补一组 `.q-你的id` 颜色即可（可选，不补也会正常显示）。

### 用表格数据生成

如果你手头是 Excel / CSV，可以按字段整理成 JSON 后替换 `flowers` 数组。字段对应关系：

| 表格列 | 字段 | 说明 |
| --- | --- | --- |
| 编号 | `number` | 图鉴编号，001–093 |
| 花色 ID | `id` | 唯一，例如 `lily-001` |
| 花种 ID | `speciesId` | 对应 species 的 id |
| 花色名 | `name` | 中文名 |
| 品质 | `quality` | common（白色）/ blue / purple / gold |
| 初始色 | `initial` | 是 / 否 |
| 亲本1、亲本2 | `recipes[0].parents` | 填花色 ID |
| 杂交/自交 | `recipes[0].type` | cross / self |
| 获取途径 | `acquisition` | 文本 |
| 备注 | `note` | 文本（可用于记录名称差异） |
| 来源 | `source` | 文本 |
| 图片 | `image` | 相对路径，例如 `./assets/flowers/lily-001.webp`；不填则自动绘制 SVG |

如果需要，我也可以再写一个 CSV → `flowers.js` 的转换脚本。

---

## 收集进度

- 自动保存在浏览器 `localStorage`，键名见 `SITE_CONFIG.storageKey`。
- 换浏览器 / 换设备不会同步。
- 「我的收集」页面可以导出 JSON 备份，在另一台设备导入。
- 清空进度只影响本机浏览器。

> 如果你以后想要账号登录和多设备同步，再接入 Supabase / Cloudflare D1 等免费额度即可；当前静态版本刻意保持零成本。

---

## 目录结构

```
flower-atlas/
├─ index.html          页面外壳、页头页脚
├─ assets/
│  ├─ app.css          花卉页面与全站布局样式
│  ├─ app.js           路由、花卉渲染、交互、localStorage
│  ├─ toolbox.css      工具箱、菜谱、地图与编辑面板样式
│  └─ toolbox.js       工具箱页面、菜谱查询/编辑、Supabase
├─ data/
│  ├─ flowers.js       花卉数据
│  ├─ toolbox.js       友邻与星海地图数据
│  └─ recipes.js       菜谱数据（161 道，含秘制菜）
├─ supabase/
│  └─ schema.sql       site_content / site_admins 表结构
├─ server.mjs          零依赖本地预览服务器
└─ README.md
```

## 设计说明

- 图标默认由 `assets/app.js` 里的 `flowerSVG()` 根据颜色和形状自动生成，不依赖外部图片素材。
- 花色图存放在 `assets/flowers/`，统一为 256×256 透明底 WebP，文件名格式 `花种ID-编号.webp`；加载失败或未配图时自动回退到 SVG。
- 「可以配出」由程序扫描所有配方的 `parents` 自动生成，补一条配方就会同时出现在亲本页和子代页，不需要额外维护反向数据。
- 想用官方/自己的图片：给 `species.image` 或 `flower.image` 填地址即可，图片会覆盖自动绘制的 SVG；加载失败时自动回退到 SVG。
- 页面适配桌面和手机；培育树在窄屏上可以横向滚动。
- 所有资料和图片请确保你有权使用；游戏素材版权归原权利人所有。

---

## 后续可以加的功能

- CSV 批量导入 / 可视化数据编辑器
- 账号登录与云端同步（Supabase 免费额度足够小站使用）
- 花期日历 / 每日提醒
- 多语言

需要哪个方向继续扩展，直接说即可。
