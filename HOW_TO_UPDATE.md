# 30 秒更新指南（HOW_TO_UPDATE）

本主页采用**数据与视图完全解耦**架构：你日常 99% 的修改只需编辑 **`data/site-data.js`** 一个文件，无需碰 HTML / CSS / JS 逻辑代码。

---

## 1. 替换姓名、学校、邮箱、头像与简历 PDF（10 秒）

打开 [`data/site-data.js`](data/site-data.js)，修改最顶部的 **`meta`** 与 **`profile`** 区块：

```js
meta: {
  lastUpdated: "2026-12-26",          // ← 改成今天日期
  title: { en: "San Zhang · CS Research Homepage", zh: "张三 · 计算机科研主页" },
  ...
},
profile: {
  name: { en: "San Zhang", zh: "张三" },
  altName: { en: "张三", zh: "San Zhang" },
  avatar: "assets/img/avatar.jpg",    // ← 把证件照/生活照放进 assets/img/（推荐 400×400 正方形）
  affiliation: { en: "XXX University", zh: "某某大学" },
  email: "yourname@university.edu.cn",
  cv: "assets/cv/CV.pdf",             // ← 把简历 PDF 放进 assets/cv/；留空 "" 则自动显示“简历（可索取）”
  ...
}
```

> 建议：同时检查 `profile.bio` 里的 `[Your University]` / `[你的学校]` 占位符，替换成你的真实学校名。

---

## 2. 补齐 PostTrain-Lab 的 Exp 2 / Exp 3 实测数据（15 秒）

跑完 3B 剩余 4 组消融后，在 `data/site-data.js` 里搜索 `sft_3b_1000`：

1. 把对应行末尾的 `, pending: true` 删掉；
2. 把空字符串 `""` 填入真实数字（GSM8K / 提分 / 格式率 / ARC / Format-100 / 对齐税）；
3. 把表标题里的 `4 / 8 runs complete` / `已完成 4 / 8 组` 改成 `8 / 8`；
4. 若重绘了新图，直接覆盖 `assets/figures/pt-3b-exp1.webp` 和 `assets/figures/pt-3b-pareto.webp`（或放入 `.png` 后把对应 `src` 改成新路径）。

---

## 3. 替换为 MiniKV-Engine / VLM-Hallucination-Probe 的 L4 真机图表（20 秒）

1. 把 Colab L4 生成的高清 PNG / WebP 图放到 `assets/figures/` 目录（例如 `kv-l4-real.png`、`vlm-l4-pareto.png`）；
2. 在 `data/site-data.js` 里找到对应项目的 `figures` 数组中带 `pending: true` 的占位项，删掉 `pending: true` 并填入 `src`：

```js
// 修改前（自动渲染虚线“真机图表待更新”占位框）
{ src: "", pending: true, tab: { en: "Pareto", zh: "帕累托" }, ... }

// 修改后（自动切换为可点击灯箱放大的高清图表）
{ src: "assets/figures/vlm-l4-pareto.png", tab: { en: "Pareto", zh: "帕累托" }, ... }
```

3. 同步更新该项目的 `status`（如把 `kind: "progress"` 改为 `kind: "done"`）与顶部 `badges` 关键指标，并更新 `meta.lastUpdated`。

---

## 4. 开源仓库代码链接（可选）

如果未来某个项目转为 Public 仓库，把对应项目 `links` 数组里的：

```js
{ type: "private", label: { en: "Code: Private Repo (Available upon Request)", zh: "Code：Private Repo（Available upon Request）" } }
```

替换为：

```js
{ type: "link", href: "https://github.com/Rust0401/posttrain-lab", label: { en: "Code (GitHub)", zh: "代码仓库（GitHub）" } }
```

---

## 5. 本地预览与一键推送上线

```powershell
# 1. 本地起静态服务预览（浏览器访问 http://localhost:8000）
cd path/to/rust0401.github.io
python -m http.server 8000

# 2. 确认无误后推送，约 30~60 秒自动生效于 https://rust0401.github.io
git add .
git commit -m "Update profile and L4 experiment results"
git push
```

> **隐私安全红线**：本仓库为 Public 公开仓库，切勿向本目录放入个人私人笔记、未脱敏证件/隐私信息或未公开的实验代码。
