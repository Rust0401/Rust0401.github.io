# 30 秒更新指南（HOW_TO_UPDATE）

本主页按 [`luost26/academic-homepage`](https://github.com/luost26/academic-homepage) 的经典双栏学术风格重构，依然保持**纯静态零依赖 + 数据视图分离**：日常更新只需编辑 **`data/site-data.js`** 一个文件。

---

## 1. 替换个人信息、学校与头像（10 秒）

打开 [`data/site-data.js`](data/site-data.js)，修改 **`meta`、`profile`、`education`** 区块：

- `profile.name`：替换成你的中英文姓名
- `profile.avatar`：将正方形个人照放到 `assets/img/avatar.jpg` 并改路径
- `profile.affiliation` & `profile.bio`：把 `[Your University]` / `[你的学校]` 改为真实学校名
- `profile.email` & `profile.emailDisplay`：替换成你的真实邮箱（`emailDisplay` 建议保留 `name(at)domain.com` 写法防爬虫）
- `profile.cv`：将简历 PDF 放入 `assets/cv/CV.pdf` 并填路径；留空 `""` 时左侧简历图标自动显示灰色提示
- `education[0].logo`：可选放入学校校徽图片（推荐透明背景正方形 PNG/SVG）

---

## 2. 添加荣誉奖项（可选）

在 `data/site-data.js` 的 **`honors`** 数组中取消注释并填写真实奖项（奖学金、竞赛等），页面会自动在 `Education` 下方渲染与模板一致的右侧斜体年份列表：

```js
honors: [
  { title: { en: "National Encouragement Scholarship", zh: "国家励志奖学金" }, date: "2025" },
],
```

---

## 3. 更新动态与实验数据

- **近期动态**：在 `news` 数组顶部新增一条 `{ year, date, text }` 即可，同一年份会自动合并到左栏年份下。
- **PostTrain-Lab Exp 2 / Exp 3**：搜索 `sft_3b_1000`，删掉 `pending: true` 并填入实测数字。
- **MiniKV-Engine / VLM-Hallucination-Probe 真机图表**：将 L4 生成的图片放入 `assets/figures/`，在对应项目的 `figures` 数组中删掉 `pending: true` 并填入 `src`；如需更换项目左侧缩略图，调整 `coverIndex` 即可。
- **项目仓库公开后**：将项目 `links` 里的 `{ type: "private" }` 改为：
  ```js
  { type: "link", href: "https://github.com/Rust0401/posttrain-lab", label: "Code" }
  ```

---

## 4. 本地预览与推送上线

```powershell
cd path/to/rust0401.github.io
python -m http.server 8000
# 浏览器打开 http://localhost:8000 确认无误后推送
git add .
git commit -m "Redesign homepage in academic-homepage style"
git push
```
