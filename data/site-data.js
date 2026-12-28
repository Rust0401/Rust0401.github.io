/* =============================================================================
 *  site-data.js — THE ONLY FILE YOU NEED TO EDIT
 *  -----------------------------------------------------------------------------
 *  所有文案 / 经历 / 动态 / 项目数据与图表路径都在这里。
 *  双语字段写法：{ en: "English", zh: "中文" }；纯字符串则中英文共用。
 *  行内富文本：**加粗**、*斜体*、`等宽代码`、[文字](#锚点或链接)。
 *  ⚠️ 快速替换个人信息：修改下面的 profile、education 与（可选）honors 区块即可。
 * ========================================================================== */

export default {
  /* ───────────────────────────── META ───────────────────────────── */
  meta: {
    lastUpdated: "2026-12-28",
    siteUrl: "https://rust0401.github.io",
    defaultLang: "auto", // "auto" | "zh" | "en"
    title: { en: "Your Name", zh: "你的姓名" },
    description: {
      en: "Undergraduate student in Computer Science focusing on LLM post-training, inference systems, and multimodal efficiency.",
      zh: "计算机科学与技术本科生，研究兴趣包括大模型后训练、推理系统与多模态高效推理。",
    },
  },

  /* ──────────────────────── PROFILE（10 秒替换区）─────────────────────── */
  profile: {
    name: { en: "Your Name", zh: "你的姓名" },
    avatar: "assets/img/avatar-placeholder.svg", // 换成 assets/img/avatar.jpg（建议正方形头像）
    position: {
      en: "Undergraduate Student (Junior)",
      zh: "计算机科学与技术 · 本科三年级",
    },
    affiliation: { en: "[Your University]", zh: "[你的学校]" },
    email: "yourname@example.com",
    // 显示用防爬虫写法；留空则直接显示 email
    emailDisplay: "yourname(at)example.com",
    github: "https://github.com/Rust0401",
    scholar: "", // 可选：Google Scholar 链接
    cv: "", // 例如 "assets/cv/CV.pdf"；留空则图标显示可索取提示
    // About Me 正文（支持多段数组，口吻平实自然）
    bio: [
      {
        en: "I am a junior undergraduate majoring in Computer Science and Technology at [Your University], currently preparing for graduate study. My interests lie in LLM post-training, inference systems, and multimodal efficiency.",
        zh: "我是 [你的学校] 计算机科学与技术专业大三本科生，目前正在准备计算机方向研究生复试。我的研究兴趣主要集中在大模型后训练、推理系统优化以及多模态高效推理。",
      },
      {
        en: "Recently, I built three single-GPU experimental testbeds and completed full NVIDIA L4 ablations on each: comparing SFT, DPO, and GRPO on math reasoning and alignment tax ([PostTrain-Lab](#p-posttrain-lab)), implementing paged KV-cache memory management and continuous batching with Sim-to-Real Qwen2.5-3B validation ([MiniKV-Engine](#p-minikv-engine)), and probing how visual-token compression trades TTFT/KV savings against coarse vs. fine-grained hallucinations on Qwen2.5-VL-3B ([VLM-Hallucination-Probe](#p-vlm-hallucination-probe)).",
        zh: "近期我在单卡 NVIDIA L4 环境下完成了三套独立实验台的工程构建与真机消融闭环：在统一预算下对比 SFT、DPO 与 GRPO 的推理表现与对齐税（[PostTrain-Lab](#p-posttrain-lab)），将操作系统分页、前缀缓存与抢占调度落地到页式 KV Cache 推理引擎并完成 Qwen2.5-3B Sim-to-Real 压测（[MiniKV-Engine](#p-minikv-engine)），以及剖析 Qwen2.5-VL 视觉 Token 压缩对粗/细粒度视觉幻觉与系统加速比的影响（[VLM-Hallucination-Probe](#p-vlm-hallucination-probe)）。",
      },
      {
        en: "I am looking for graduate research opportunities and always glad to discuss related topics via email.",
        zh: "期待在研究生阶段加入课题组继续做相关研究，欢迎随时通过邮件交流。",
      },
    ],
  },

  /* ─────────────────────────── EDUCATION ─────────────────────────── */
  education: [
    {
      school: { en: "[Your University]", zh: "[你的学校]" },
      // 可选：把学校校徽图片放进 assets/img/ 并填路径；留空则显示极简默认图标
      logo: "",
      dept: {
        en: "School of Computer Science and Technology",
        zh: "计算机科学与技术学院",
      },
      degree: {
        en: "B.Eng. in Computer Science",
        zh: "工学学士（在读）· 计算机科学与技术",
      },
      date: {
        en: "Sep. 2023 – present",
        zh: "2023.09 – 至今",
      },
    },
  ],

  /* ──────────────────── SKILLS & FOUNDATIONS ──────────────────── */
  // 放在 Education 同卡片右栏；简洁条目，不堆砌徽章墙
  skills: [
    {
      label: { en: "Post-Training", zh: "大模型后训练" },
      detail: "PyTorch, Transformers 5.x, TRL (SFT / DPO / GRPO), PEFT / QLoRA",
    },
    {
      label: { en: "Inference Systems", zh: "推理系统" },
      detail: "Paged KV Cache, Continuous Batching, Prefix Caching, CUDA Profiling",
    },
    {
      label: { en: "Multimodal", zh: "多模态推理" },
      detail: "Qwen2.5-VL, 3D M-RoPE, FastV, ToMe, POPE & Counterfactual Probes",
    },
    {
      label: { en: "408 Foundations", zh: "408 专业基础" },
      detail: {
        en: "Data Structures, Computer Organization, Operating Systems, Networks",
        zh: "数据结构、计算机组成原理、操作系统、计算机网络",
      },
    },
    {
      label: { en: "Engineering", zh: "工程工具" },
      detail: "Python, pytest (163 tests across 3 repos), Linux, Git, Colab T4 / L4",
    },
  ],

  /* ──────────────────── HONORS & AWARDS（可选）──────────────────── */
  // 有真实奖项/奖学金时取消注释并填写，页面会自动在 Education 下方或右栏显示
  honors: [
    // { title: { en: "National Encouragement Scholarship", zh: "国家励志奖学金" }, date: "2025" },
    // { title: { en: "First Prize, Blue Bridge Cup (C/C++)", zh: "蓝桥杯省一等奖" }, date: "2024" },
  ],

  /* ───────────────────────────── NEWS ───────────────────────────── */
  news: [
    {
      year: "2026",
      date: { en: "Dec", zh: "12月" },
      text: {
        en: "Finished full Colab L4 benchmark (18 configs + 2 A/B verifications + 448²/672²/1120² 1600-tok profile, 13,000 Qwen2.5-VL-3B inferences) and 81 tests for [VLM-Hallucination-Probe](#p-vlm-hallucination-probe): `fastv_k4_r0.25` reached 86.87% POPE F1 (60.6% KV saved) and 2D stride lifted OCR +44.0%.",
        zh: "完成 [VLM-Hallucination-Probe](#p-vlm-hallucination-probe) Colab L4 全量 18 组 + 2 组真机 A/B 补测 + 1120²（1600 tok）三档 Profile（累计 13,000 次 Qwen2.5-VL-3B 推理）与 81 项测试：`fastv_k4_r0.25` 达 86.87% POPE F1（省 60.6% KV），2D 采样修复使 OCR 暴涨 +44.0%。",
      },
      badge: { text: { en: "L4 Done", zh: "真机完工" }, tone: "success" },
    },
    {
      year: "2026",
      date: { en: "Dec", zh: "12月" },
      text: {
        en: "Completed Sim-to-Real L4 validation on real Qwen2.5-3B BF16 weights and 27 L1/L2 tests for [MiniKV-Engine](#p-minikv-engine): continuous batching raised throughput 1.93× (P50 TTFT −41.8×) and paged KV eliminated 38.8% external fragmentation.",
        zh: "完成 [MiniKV-Engine](#p-minikv-engine) 在 Colab L4 上的 Qwen2.5-3B BF16 真机 Sim-to-Real 压测与 27 项 L1/L2 测试：连续批处理吞吐提升 1.93×（P50 TTFT 降 41.8×），页式 KV 消除 38.8% 外部碎片。",
      },
      badge: { text: { en: "L4 Done", zh: "真机完工" }, tone: "success" },
    },
    {
      year: "2026",
      date: { en: "Dec", zh: "12月" },
      text: {
        en: "Completed all 8 Qwen2.5-3B runs (Exp 1–3) on Colab L4 and 55 regression tests for [PostTrain-Lab](#p-posttrain-lab); GRPO-160 (2.28 GB VRAM) achieved 75.2% GSM8K at 0.0% alignment tax, outperforming 7,473-sample SFT (67.6%, +3.8% tax).",
        zh: "完成 [PostTrain-Lab](#p-posttrain-lab) 在 Colab L4 上的全部 8 组 3B 消融（Exp 1–3）与 55 项回归测试，160 题 GRPO（2.28 GB 显存）以 75.2% GSM8K 与 0.0% 对齐税稳健优于 7,473 题全量 SFT（67.6%，+3.8% 税）。",
      },
      badge: { text: { en: "L4 Done", zh: "真机完工" }, tone: "success" },
    },
  ],

  /* ───────────────────────── UI LABELS ───────────────────────── */
  ui: {
    nav: {
      home: { en: "Home", zh: "主页" },
      news: { en: "News", zh: "动态" },
      projects: { en: "Projects", zh: "项目" },
    },
    sections: {
      about: { en: "About Me", zh: "关于我" },
      education: { en: "Education", zh: "教育背景" },
      skills: { en: "Skills & Foundations", zh: "技术背景" },
      honors: { en: "Honors & Awards", zh: "荣誉奖项" },
      news: { en: "News", zh: "近期动态" },
      projects: { en: "Selected Projects", zh: "代表项目" },
      projectsHint: {
        en: "Click [Details & Tables] on any project to inspect figures and ablations",
        zh: "点击项目下方 [实验细节与表格] 可展开完整消融数据与图表",
      },
    },
    links: {
      detailsShow: { en: "Details & Tables", zh: "实验细节与表格" },
      detailsHide: { en: "Hide Details", zh: "收起细节" },
      figures: { en: "Figures", zh: "图表" },
      codePrivate: { en: "Code: Private (upon request)", zh: "Code: 暂未公开（可索取）" },
      cv: { en: "CV", zh: "简历" },
      cvOnRequest: { en: "CV available upon request", zh: "简历可邮件索取" },
    },
    details: {
      figures: { en: "Figures", zh: "图表" },
      enlarge: { en: "Click to enlarge", zh: "点击放大" },
      highlights: { en: "Implementation & Design", zh: "实现要点" },
      keyFindings: { en: "Key Findings", zh: "主要发现" },
      setup: { en: "Controlled Setup", zh: "控制变量设置" },
      pendingRow: { en: "queued", zh: "排队中" },
      pendingFigure: { en: "Real-GPU figure pending", zh: "真机图表待更新" },
    },
    footer: {
      lastUpdated: { en: "Last updated:", zh: "最后更新：" },
      credit: { en: "Layout inspired by academic-homepage", zh: "版式参考 academic-homepage" },
    },
    lightbox: {
      close: { en: "Close", zh: "关闭" },
      prev: { en: "Previous", zh: "上一张" },
      next: { en: "Next", zh: "下一张" },
      original: { en: "Open original", zh: "查看原图" },
    },
    menu: { en: "Menu", zh: "菜单" },
  },

  /* ─────────────────────────── PROJECTS ─────────────────────────── */
  projects: [
    /* ====================== P1 · PostTrain-Lab ====================== */
    {
      id: "posttrain-lab",
      title: {
        en: "PostTrain-Lab: Comparing SFT, DPO, and GRPO under Fixed Single-GPU Budgets",
        zh: "PostTrain-Lab：单卡预算下的 SFT / DPO / GRPO 对比与对齐税分析",
      },
      coverIndex: 2, // pt-3b-pareto.webp
      meta: "Qwen2.5-1.5B / 3B-Instruct · TRL 1.x · PEFT · 4-bit QLoRA (NF4) · 55 pytest tests · Colab T4 / L4",
      venue: { en: "Research Engineering Project, 2026", zh: "科研工程项目 · 2026" },
      badges: [
        { text: { en: "Real GPU (T4 / L4 · 12 Runs)", zh: "真机实测 (T4 / L4 · 12 组)" }, tone: "success" },
      ],
      summary: {
        en: "A controlled post-training testbed evaluating SFT, DPO, and GRPO (RLVR) on GSM8K while measuring general-capability degradation on ARC-Challenge and a 5-category Format-100 suite. On Qwen2.5-1.5B, GRPO gains +28.0% GSM8K with 32 prompts at 0.0% tax; across all 8 Qwen2.5-3B runs on L4 (2.28 GB peak VRAM), off-policy SFT drops −14.0% (+4.8% tax) and even 7,473-sample SFT stops at 67.6% (+3.8% tax), while 160-prompt GRPO is the only non-degrading Pareto-dominant run (75.2%, 0.0% tax).",
        zh: "在相同基座、4-bit QLoRA 预算与统一规则判分器下横向对比 SFT、DPO 与 GRPO（RLVR），并在 ARC-Challenge 与五维 Format-100 上量化「对齐税」。在 1.5B 上 GRPO 仅用 32 题提分 +28.0% 且零对齐税；在 L4 上全部 8 组 3B 消融中（峰值显存 2.28 GB），Off-policy SFT 回落 −14.0%（税 +4.8%），扩至全量 7,473 题也仅回升至 67.6%（税 +3.8%），而 160 题 GRPO 是唯一保持强基座不退化且取得正向点估计（75.2%，格式率 +6.8%）与 0.0% 对齐税的帕累托占优方案。",
      },
      highlights: [
        {
          en: "**Unified anti-hacking verifier:** One deterministic rule judge (`Decimal/Fraction` with exponent overflow guard, question-aware percentage handling, case-smuggling rejection, and additive / gated GRPO rewards) serves DPO mining, GRPO online RL, and offline eval.",
          zh: "**防作弊统一规则判分器：** 同一套确定性裁判（带溢出保护的 `Decimal/Fraction`、问句感知百分比兼容、拦截大小写标签走私、支持线性/门控双模式奖励）贯穿 DPO 筛选、GRPO 在线奖励与离线评测。",
        },
        {
          en: "**Five-category alignment-tax microscope:** All 8 3B runs have 0.0% cross-task XML tag leakage (`ARC_strict == ARC_knowledge`), yet Format-100 catches hidden degradation shifting from `exact_bullets` (95% → 55% at 160 samples) to 25-word `keyword_and_length` control (95% → 50%–70% at 1K–7.5K).",
          zh: "**五维对齐税显微镜：** 3B 全场 8 组跨任务标签泄露率均为 0.0%（`ARC 严格 == 纯知识`），但 Format-100 精准抓出隐性退化从小样本 `exact_bullets`（95% → 55%）向中大样本 25 词上限 `keyword_and_length`（95% → 50%–70%）的转移。",
        },
        {
          en: "**Single-GPU & statistical rigor:** Local NVMe staging eliminates Drive FUSE symlink truncation (`SafetensorError`); evaluation logs per-item predictions, 95% Wilson CIs, and paired Exact McNemar p-values.",
          zh: "**单卡工程与统计严谨性：** 本地 NVMe 实文件通道根治 Google Drive FUSE 软链接 79B 截断；评测自动落盘逐题向量、95% Wilson 置信区间与配对 Exact McNemar 检验。",
        },
      ],
      figures: [
        {
          src: "assets/figures/pt-architecture.webp",
          tab: { en: "Architecture", zh: "系统架构" },
          tag: { en: "Diagram", zh: "架构图" },
          caption: {
            en: "End-to-end architecture: config hub → stratified data pipeline → shared QLoRA base → SFT / DPO / GRPO trainers → unified 3-benchmark evaluation.",
            zh: "端到端系统架构：配置中枢 → 难度分层数据管道 → 共享 QLoRA 底座 → SFT / DPO / GRPO 三训练器 → 统一三科评测。",
          },
        },
        {
          src: "assets/figures/pt-3b-exp1.webp",
          tab: { en: "3B · All 8", zh: "3B · 全 8 组" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Qwen2.5-3B-Instruct on L4 (500 held-out items): GSM8K accuracy, strict format rate, ARC-Challenge, and Format-100 across all 8 runs.",
            zh: "Qwen2.5-3B-Instruct（L4，500 题留出评测）：全部 8 组实验的 GSM8K 准确率、严格格式率、ARC-Challenge 与 Format-100 对比。",
          },
        },
        {
          src: "assets/figures/pt-3b-pareto.webp",
          tab: { en: "3B · Pareto", zh: "3B · 帕累托" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Reasoning gain vs. alignment tax across all 8 3B runs (non-overlapping layout). Upper-left is better: GRPO-160 dominates all SFT and DPO variants.",
            zh: "全部 8 组 3B 实验的推理提分 vs 对齐税帕累托图（左上越优）：GRPO-160 位于原点上方且零对齐税，帕累托占优于全部 SFT 与 DPO 变体。",
          },
        },
        {
          src: "assets/figures/pt-3b-grpo-curve.webp",
          tab: { en: "GRPO curve", zh: "GRPO 曲线" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "GRPO 3B training dynamics over 80 optimizer steps: total reward, oscillating strict-format reward (0.055–0.130, explaining 61.2% format rate), completion length, and KL.",
            zh: "GRPO 3B 完整 80 步在线 RL 曲线：总奖励、严格格式奖励（0.055–0.130 区间震荡，解释 61.2% 格式率）、稳定生成长度（170–220 token）与极紧 KL。",
          },
        },
        {
          src: "assets/figures/pt-3b-exp23.webp",
          tab: { en: "Exp 2 & 3", zh: "实验 2 & 3" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Exp 2 data scaling (SFT 160 / 1K / 7,473 vs. GRPO-160) and Exp 3 LoRA rank inverted-U curve (r = 8 / 16 / 64 at α = 2r).",
            zh: "实验 2 数据规模消融（SFT 160 / 1K / 全量 7,473 对比 GRPO-160）与实验 3 LoRA Rank 倒 U 型曲线（r = 8 / 16 / 64，α = 2r）。",
          },
        },
        {
          src: "assets/figures/pt-1p5b-pareto.webp",
          tab: { en: "1.5B · Pareto", zh: "1.5B · 帕累托" },
          tag: { en: "Real GPU · T4", zh: "真机 · T4" },
          caption: {
            en: "Reasoning gain vs. alignment tax on Qwen2.5-1.5B-Instruct (T4, debug tier). GRPO reaches +28.0% with 32 prompts at 0.0% tax.",
            zh: "Qwen2.5-1.5B-Instruct（T4，debug 档）推理提分 vs 对齐税：GRPO 仅 32 题 +28.0%，对齐税 0.0%。",
          },
        },
      ],
      details: {
        formula: {
          label: { en: "Alignment tax definition", zh: "对齐税定义" },
          text: "AlignmentTax = Acc_general(Base) − Acc_general(PostTrained),   Acc_general = ½ · (ARC_strict + Format-100)",
        },
        setup: [
          { k: { en: "Base models", zh: "基座模型" }, v: "Qwen2.5-1.5B-Instruct (T4 · fp16) · Qwen2.5-3B-Instruct (L4 · bf16)" },
          { k: { en: "Adapter", zh: "适配器" }, v: "4-bit NF4 + double quant · LoRA r=16 (Exp 3: 8/16/64), α=2r · 7 projections" },
          { k: { en: "Train pool (3B)", zh: "训练题池（3B）" }, v: "160 difficulty-stratified GSM8K-train prompts shared across Exp 1; 1K / 7,473 for Exp 2–3" },
          { k: { en: "Eval (3B)", zh: "评测（3B）" }, v: "GSM8K-test 250 + ARC-Challenge 150 + Format-100 (5 rule families) · greedy decoding" },
          { k: "SFT", v: "lr 2e-4 · eff. batch 16 · 2 ep (160/1K) & 1 ep (7,473 = 468 steps) · completion-only loss" },
          { k: "DPO", v: "β = 0.1 · lr 5e-5 · 1 ep (19 steps) · 145 pairs (111 on-policy + 34 gold_fallback)" },
          { k: "GRPO", v: "G = 4 · β = 0.04 · lr 5e-6 · 1 ep (80 steps, train cap 320 / eval 384) · 2.28 GB peak VRAM" },
        ],
        tables: [
          {
            title: { en: "Qwen2.5-3B-Instruct · NVIDIA L4 · 500-item evaluation (all 8 / 8 runs complete)", zh: "Qwen2.5-3B-Instruct · NVIDIA L4 · 500 题评测（全部 8 / 8 组完工）" },
            columns: [
              { en: "Exp", zh: "实验" }, { en: "Run", zh: "实验名" }, { en: "Method", zh: "方法" }, { en: "Train (ep)", zh: "样本 (轮次)" },
              "GSM8K", { en: "Gain", zh: "提分" }, { en: "Format", zh: "格式率" }, "ARC", "Fmt-100", "KwLen", { en: "Tax ↓", zh: "对齐税 ↓" },
            ],
            numericFrom: 4,
            rows: [
              { cells: ["0", "base_3b", "Base", "—", "73.6", "+0.0", "54.4", "84.0", "94.0", "95.0", "+0.0"] },
              { cells: ["1", "sft_3b_160", "SFT r=16", "160 (2 ep)", "59.6", "−14.0", "99.6", "83.3", "85.0", "90.0", "+4.8"], tone: "bad" },
              { cells: ["1", "dpo_3b_160", "DPO r=16", "145p (1 ep)", "42.0", "−31.6", "22.8", "84.7", "94.0", "95.0", "−0.3"] },
              { cells: ["1", "grpo_3b_160", "GRPO r=16", "160 (1 ep)", "75.2", "+1.6", "61.2", "84.0", "94.0", "95.0", "0.0"], tone: "best" },
              { cells: ["2", "sft_3b_1000", "SFT r=16", "1,000 (2 ep)", "62.4", "−11.2", "99.6", "82.0", "86.0", "70.0", "+5.0"] },
              { cells: ["2", "sft_3b_full7k", "SFT r=16", "7,473 (1 ep)", "67.6", "−6.0", "100.0", "83.3", "87.0", "60.0", "+3.8"] },
              { cells: ["3", "sft_3b_1000_r8", "SFT r=8", "1,000 (2 ep)", "58.8", "−14.8", "99.6", "82.7", "87.0", "70.0", "+4.2"] },
              { cells: ["3", "sft_3b_1000_r64", "SFT r=64", "1,000 (2 ep)", "60.4", "−13.2", "99.2", "83.3", "87.0", "50.0", "+3.8"] },
            ],
            note: {
              en: "Unit: %. All 8 runs have 0.0% XML tag leak on ARC & Format-100. On N=250 (SE 2.79%), GRPO 75.2% (95% Wilson CI [69.5, 80.1]) vs. Base 73.6% ([67.8, 78.7]) is a +4-item point gain; its primary statistical strength is non-degrading robustness vs. SFT (−14.0%, p<0.001) & DPO (−31.6%) plus 0.0% tax. Eval times: Base 457s, SFT-160 538s, DPO 898s, GRPO 861s.",
              zh: "单位：%。全 8 组跨任务 XML 标签泄露率均为 0.0%。在 N=250（SE 2.79%）下，GRPO 75.2%（95% Wilson CI [69.5, 80.1]）较 Base 73.6%（[67.8, 78.7]）净增 4 题，核心统计结论在于同预算下相对 SFT（−14.0%, p<0.001）与 DPO（−31.6%）的非退化稳健性与 0.0% 对齐税。评测耗时：Base 457s、SFT-160 538s、DPO 898s、GRPO 861s。",
            },
          },
          {
            title: { en: "Qwen2.5-1.5B-Instruct · Tesla T4 · debug tier (110-item smoke evaluation)", zh: "Qwen2.5-1.5B-Instruct · Tesla T4 · debug 档（110 题冒烟评测）" },
            columns: [
              { en: "Run", zh: "实验名" }, { en: "Method", zh: "方法" }, { en: "Train", zh: "训练量" }, { en: "Peak VRAM", zh: "峰值显存" },
              "GSM8K", { en: "Gain", zh: "提分" }, { en: "Format", zh: "格式率" }, "ARC", "Format-100", { en: "Tax ↓", zh: "对齐税 ↓" },
            ],
            numericFrom: 3,
            rows: [
              { cells: ["base", "Base", "—", "—", "22.0", "+0.0", "38.0", "63.3", "56.7", "+0.0"] },
              { cells: ["sft_debug", "SFT", "100 (1 ep)", "1.42 GB", "38.0", "+16.0", "100.0", "63.3", "60.0", "−1.7"] },
              { cells: ["dpo_debug", "DPO", "94p (1 ep)", "1.43 GB", "30.0", "+8.0", "90.0", "63.3", "63.3", "−3.3"] },
              { cells: ["grpo_debug", "GRPO", "32 (1 ep)", "1.36 GB", "50.0", "+28.0", "88.0", "63.3", "56.7", "0.0"], tone: "best" },
            ],
            note: {
              en: "Held-out split: GSM8K 50 · ARC 30 · Format 30. Demonstrates cross-scale diminishing return of RLVR from weak 1.5B (+28.0%) to strong 3B (+1.6%).",
              zh: "留出评测：GSM8K 50 · ARC 30 · Format 30；与 3B 共同构成弱基座（+28.0%）→ 强基座（+1.6%）的跨尺度边际收敛规律。",
            },
          },
        ],
        findings: [
          {
            title: { en: "Off-policy SFT: dual-factor regression & hidden length-control tax", zh: "Off-policy SFT：双因子退化与隐性词长控制税" },
            body: {
              en: "On 3B, fitting terse GSM8K human notes together with KL-free `lr=2e-4` drift drops GSM8K −14.0% and shifts Format-100 tax from `exact_bullets` (95% → 55% at 160 samples) to 25-word `keyword_and_length` (95% → 50%–70% at 1K–7.5K) and `forbidden_word` (75%–85%), even with 0.0% XML tag leakage.",
              zh: "在 3B 上，拟合简短人工 CoT 与无 KL 下 `lr=2e-4` 漂移共同导致 GSM8K 回落 −14.0%；尽管跨任务标签泄露率为 0.0%，小样本打崩 `exact_bullets`（95% → 55%），中大样本列表恢复但 25 词上限 `keyword_and_length` 跌至 **50%–70%**（`r=64` 最低 50%）。",
            },
          },
          {
            title: { en: "DPO: zero tax, but likelihood displacement causes 4-class compound degradation", zh: "DPO：零对齐税，但似然偏移引发四类复合退化" },
            body: {
              en: "KL anchoring (β = 0.1) preserves ARC (84.7%) and Format-100 (94.0%, tax **−0.3%**), but `rewards/chosen = −0.33 < 0` suppresses XML tags shared between chosen and hard-negative rejected pairs. Auditing all 20 logged bad cases shows **40%** verbose unclosed derivations, **20%** short (`<150 tok`) early-EOS omissions of `<answer>`, **20%** repeated `<reasoning>` tags, and **20%** arithmetic errors inside closed tags. (Eval time 898s vs. GRPO 861s reflects 252-layer PeftModel overhead + batch-8 max-length straggler effects.)",
              zh: "KL 锚定（β = 0.1）保住全部通用能力（税 **−0.3%**），但 `rewards/chosen = −0.33 < 0` 连带压低正负样本共有的 XML 标签概率。20 条落盘错题精确四分类为：**40%** 超长未闭合截断、**20%** `<150 tok` 提前停机漏写 `<answer>`、**20%** 双 `<reasoning>` 复读、**20%** 闭合标签后算术错误。（DPO 898s 与 GRPO 861s 耗时接近主要源于 252 层 PEFT 旁路开销与 `batch_size=8` 木桶效应。）",
            },
          },
          {
            title: { en: "GRPO robustness, Exp 2 scaling, and Exp 3 LoRA rank sweet spot", zh: "GRPO 稳健占优、Exp 2 数据上限与 Exp 3 Rank 甜点" },
            body: {
              en: "At **2.28 GB** peak VRAM, 160-prompt GRPO outperforms 46× more SFT data (7,473 samples, 1 ep: 67.6%, +3.8% tax). Under `seed=42` at 1K samples, LoRA rank follows an empirical inverted-U (`r=8: 58.8% → r=16: 62.4% → r=64: 60.4%`, with `r=64` suffering the worst 50% `keyword_and_length` drop). Codebase also provides `--reward-mode gated`, `--gsm8k-max-new-tokens 768`, `--gsm8k-eval-samples 1319`, and `--lr 2e-5` for v2 ablations.",
              zh: "仅 160 题与 **2.28 GB** 显存的 GRPO 稳健优于 46 倍数据量的全量 SFT（7,473 题 1 ep：67.6%，税 +3.8%）；Exp 3 同 1K 题下 LoRA Rank 呈经验倒 U 型（`r=8: 58.8% → r=16: 62.4% → r=64: 60.4%`，且 `r=64` 词长控制跌至最低 50%）。代码已原生开放 `--reward-mode gated`、`--gsm8k-max-new-tokens 768`、`--gsm8k-eval-samples 1319` 与 `--lr 2e-5` 供 v2 扩展验证。",
            },
          },
        ],
      },
      links: [{ type: "private" }],
    },

    /* ====================== P2 · MiniKV-Engine ====================== */
    {
      id: "minikv-engine",
      title: {
        en: "MiniKV-Engine: Paged KV-Cache & Continuous-Batching Inference Testbed",
        zh: "MiniKV-Engine：页式 KV Cache 与连续批处理推理调度实验台",
      },
      coverIndex: 2, // kv-l4-exp2-paging.webp
      meta: "Pure PyTorch Qwen2.5-3B BF16 runner (GQA · RoPE · SwiGLU) · L4 Sim-to-Real · 27 L1/L2 tests · Aligned with vLLM / nano-vllm",
      venue: { en: "Systems Project, 2026", zh: "系统工程项目 · 2026" },
      badges: [
        { text: { en: "Real GPU (L4 · Qwen2.5-3B)", zh: "真机实测 (L4 · Qwen2.5-3B)" }, tone: "success" },
      ],
      summary: {
        en: "A lightweight LLM inference testbed translating OS memory management (page tables, reference-counted sharing, copy-on-write, FIFO/LRU/LFU eviction, and pinned-memory swapping) into KV-cache mechanisms behind dual Roofline-simulator and pure-PyTorch Qwen2.5-3B runners. Verified end-to-end on Colab NVIDIA L4 (578.3 s wall time, 6.09–6.64 GB peak VRAM): continuous batching boosts saturated throughput 1.93× (−41.8× P50 TTFT) and paged KV eliminates 38.8% external fragmentation while raising concurrency 1.75×.",
        zh: "将操作系统内存管理原语（分页页表、引用计数共享、写时复制 COW、FIFO/LRU/LFU 置换与锁页对换）落地至 LLM 推理引擎的双执行器实验台（本地 Roofline 仿真 + 纯 PyTorch Qwen2.5-3B 真机）。已在 Colab NVIDIA L4（BF16 实文件权重，峰值显存 6.09–6.64 GB）完成全套 Exp 1–4 Sim-to-Real 闭环：连续批处理使饱和吞吐提升 1.93×（P50 TTFT 降 41.8×），页式 KV 彻底消除 38.8% 外部碎片并将并发提升 1.75×。",
      },
      highlights: [
        {
          en: "**PagedBlockManager:** Pre-allocated physical block pool, per-sequence `BlockTable` (`pos // B`, `pos % B`), `ref_count` sharing, tail-block COW, pinned-memory GPU ⇄ CPU swap (`80.0 ms` saving 2,059 tokens), and strict block-conservation audits.",
          zh: "**PagedBlockManager：** 启动预分配物理块池、每序列 `BlockTable`、引用计数共享、共享末块 COW、CUDA 锁页内存 GPU ⇄ CPU 对换（80.0 ms 省去 2,059 tok 重算）及物理块守恒审计。",
        },
        {
          en: "**Radix-safe PrefixCache:** Deterministic 64-bit chained `blake2b` hashing with exact `token_ids` collision re-check and Radix-tree leaf protection preventing orphan blocks under FIFO / LRU / LFU (`LFU 39.4% > LRU 36.9% > FIFO 34.0%` on L4).",
          zh: "**Radix 拓扑安全 PrefixCache：** 链式 64-bit `blake2b` 哈希 + 命中后 `token_ids` 防碰撞二次校验 + 拓扑叶保护根除孤儿块，L4 真机实测 `LFU (39.4%) > LRU (36.9%) > FIFO (34.0%)`。",
        },
        {
          en: "**Sim-to-Real transparency:** Passes 27 L1/L2 tests including Tiny-Qwen2 numeric equivalence vs. standard SDPA (`max |Δlogits| < 1e-4`), and explains why `B=8` (77.4 tok/s) edges out `B=16` (73.8 tok/s) under tight real-GPU KV budgets.",
          zh: "**Sim-to-Real 物理归因：** 27 项 L1/L2 测试 0 告警全绿（含 Tiny-Qwen2 真实张量对比 SDPA `max |Δlogits| < 1e-4`），并从纯 PyTorch `index_select` 启动数与紧预算内碎差异定量解释真机 `B=8`（77.4 tok/s）反超 `B=16`（73.8 tok/s）。",
        },
      ],
      figures: [
        {
          src: "assets/figures/kv-architecture.svg",
          tab: { en: "Architecture", zh: "系统架构" },
          tag: { en: "Diagram", zh: "架构图" },
          caption: {
            en: "One LLMEngine.step(): scheduler → KV manager ⇄ prefix cache → dual Roofline / PyTorch Qwen2.5 runner → metrics.",
            zh: "单次 LLMEngine.step() 流程：调度器 → KV 管理器 ⇄ 前缀缓存 → 双模式执行器（仿真/真机）→ 指标记录。",
          },
        },
        {
          src: "assets/figures/kv-l4-exp1-batching.webp",
          tab: { en: "L4 · Exp 1", zh: "L4 · 实验 1" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Colab L4 real Qwen2.5-3B BF16: static vs. continuous batching (4.0 rps: 1.93× throughput, 41.8× P50 TTFT drop; 1.5 rps: 63.8× P99 TTFT drop).",
            zh: "Colab L4 真机 Qwen2.5-3B BF16：静态 vs 连续批处理（4.0 rps 吞吐 1.93×、P50 TTFT 降 41.8×；1.5 rps P99 TTFT 降 63.8×）。",
          },
        },
        {
          src: "assets/figures/kv-l4-exp2-paging.webp",
          tab: { en: "L4 · Exp 2", zh: "L4 · 实验 2" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Colab L4 real Qwen2.5-3B BF16: contiguous (38.8% external frag, conc 8) vs. paged KV (0% ext frag, conc 14, B=8 peak 77.4 tok/s).",
            zh: "Colab L4 真机 Qwen2.5-3B BF16：连续分配（38.8% 外碎，并发 8）vs 页式 KV（0% 外碎，并发 14，B=8 达 77.4 tok/s）。",
          },
        },
        {
          src: "assets/figures/kv-l4-exp3-prefix.webp",
          tab: { en: "L4 · Exp 3", zh: "L4 · 实验 3" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Colab L4 real Qwen2.5-3B BF16: prefix caching eviction ablation under bursty scans (LFU 39.4% > LRU 36.9% > FIFO 34.0% hit rate).",
            zh: "Colab L4 真机 Qwen2.5-3B BF16：突发冷扫描下前缀缓存置换消融（块命中率 LFU 39.4% > LRU 36.9% > FIFO 34.0%）。",
          },
        },
        {
          src: "assets/figures/kv-l4-exp4-preemption.webp",
          tab: { en: "L4 · Exp 4", zh: "L4 · 实验 4" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Colab L4 real Qwen2.5-3B BF16: overload preemption (pinned CPU Swap takes 80.0 ms to save 2,059 recomputed tokens; 62.8 vs. 62.5 tok/s).",
            zh: "Colab L4 真机 Qwen2.5-3B BF16：过载抢占（锁页 CPU Swap 仅用 80.0 ms 省去 2,059 tok 重算，吞吐与 P99 尾延迟双胜）。",
          },
        },
      ],
      details: {
        notice: {
          en: "Real-GPU measurements below use **Colab NVIDIA L4 22GB + official Qwen2.5-3B-Instruct BF16 weights** (actual CUDA step timings, pinned-memory swaps, and `max_memory_allocated` 6,091–6,638 MB) with offline Poisson trace replay and `--ignore-eos` controlled lengths.",
          zh: "下表真机数据来自 **Colab NVIDIA L4 22GB + 官方 Qwen2.5-3B-Instruct BF16 实文件权重**（真实 CUDA 同步步耗、锁页内存 Swap 与 `max_memory_allocated` 6,091–6,638 MB），采用离线泊松回放与 `--ignore-eos` 受控长度标准压测口径。",
        },
        tables: [
          {
            title: { en: "Exp 1–4 Sim-to-Real Summary: Local Roofline vs. Colab L4 Real Qwen2.5-3B BF16", zh: "实验 1–4 Sim-to-Real 总览：本地 Roofline 仿真 vs Colab L4 真机实测" },
            columns: [{ en: "Experiment", zh: "实验维度" }, { en: "Roofline Simulation", zh: "本地 Roofline 仿真" }, { en: "Colab L4 Real GPU (BF16)", zh: "Colab L4 真机实测 (BF16)" }],
            rows: [
              { cells: [{ en: "Exp 1 · Batching", zh: "Exp 1 · 调度范式" }, "20 rps: 2.51× (200 → 501 tok/s); 2 rps TTFT P50 −62×", "4.0 rps: **1.93×** (37.2 → 71.6 tok/s), P50 TTFT **−41.8×** (8441 → 202 ms); 1.5 rps P99 **−63.8×**"], tone: "best" },
              { cells: [{ en: "Exp 2 · Paging", zh: "Exp 2 · 页式显存" }, "Contig 38.5% / 55.5% frag; Paged 0% ext, B=16 peak 543.8 tok/s", "Contig **38.4% / 38.8%** (189 blocks, conc 8); Paged **0% ext**, conc **14 (1.75×)**, **B=8 peak 77.4 tok/s**"] },
              { cells: [{ en: "Exp 3 · Prefix", zh: "Exp 3 · 前缀缓存" }, "LFU 50.8% > LRU 45.6% > FIFO 44.7%", "**LFU 39.4% > LRU 36.9% > FIFO 34.0%** (evictions 710 vs. 777)"] },
              { cells: [{ en: "Exp 4 · Preempt", zh: "Exp 4 · 过载抢占" }, "Swap 90.5 ms saves 12,332 tok (307.3 vs. 302.6 tok/s)", "Pinned Swap **80.0 ms** saves **2,059 tok** (62.8 vs. 62.5 tok/s; E2E P99 38.48s vs. 38.69s)"] },
            ],
          },
          {
            title: { en: "Exp 2 · Contiguous vs. Paged KV on Real Colab L4 (Qwen2.5-3B BF16)", zh: "实验 2 · Colab L4 真机连续 vs 页式 KV 消融（Qwen2.5-3B BF16）" },
            columns: [{ en: "Config", zh: "配置" }, { en: "Internal frag.", zh: "内部碎片" }, { en: "External frag.", zh: "外部碎片" }, { en: "Blocks", zh: "碎片阻塞" }, { en: "Throughput (tok/s)", zh: "吞吐 (tok/s)" }, { en: "Peak conc.", zh: "峰值并发" }, { en: "Peak VRAM", zh: "峰值显存" }],
            numericFrom: 1,
            rows: [
              { cells: ["Contiguous", "38.35%", "38.77%", "189", "73.2", "8", "6,106 MB"], tone: "bad" },
              { cells: ["Paged B=8", "2.40%", "0.00%", "0", "77.4", "14", "6,097 MB"], tone: "best" },
              { cells: ["Paged B=16", "4.84%", "0.00%", "0", "73.8", "14", "6,091 MB"] },
              { cells: ["Paged B=32", "9.63%", "0.00%", "0", "73.2", "13", "6,100 MB"] },
              { cells: ["Paged B=64", "18.48%", "0.00%", "0", "72.4", "12", "6,091 MB"] },
            ],
            note: { en: "Under tight real-GPU KV budgets, B=8 cuts internal fragmentation in half (2.40% vs. 4.84%), lifts mean concurrency (8.29 vs. 7.60), and finishes in 18 fewer forward steps (197 vs. 215), while PyTorch index_select launches stay constant per layer.", zh: "在真机紧预算下，B=8 凭更低内碎（2.40% vs 4.84%）与更高平均并发（8.29 vs 7.60）少跑 18 个前向步（197 vs 215 步，省 ~1.01s），且纯 PyTorch 单次 `index_select` 启动数不随块数翻倍。" },
          },
          {
            title: { en: "OS concept ↔ MiniKV-Engine mechanism", zh: "408 操作系统原语 ↔ MiniKV-Engine 机制对照" },
            columns: [{ en: "408 OS concept", zh: "408 操作系统" }, { en: "Engine component", zh: "引擎组件" }, { en: "Role", zh: "作用" }],
            rows: [
              { cells: [{ en: "Page frames", zh: "物理页框" }, "KVBlockPool", { en: "One-shot HBM pre-allocation, zero runtime malloc churn", zh: "启动一次性预分配显存，避免运行时分配抖动" }] },
              { cells: [{ en: "Page table", zh: "页表" }, "BlockTable", { en: "pos → (pos // B, pos % B); internal frag ≤ B − 1 slots", zh: "pos → (pos // B, pos % B)；内部碎片 ≤ B − 1 槽位" }] },
              { cells: [{ en: "Page sharing + COW", zh: "页面共享 + COW" }, "PrefixCache · ref_count", { en: "Shared system prompts computed once with collision re-check", zh: "共享前缀一次计算 + 防碰撞精确校验" }] },
              { cells: [{ en: "Page replacement", zh: "页面置换" }, "FIFO / LRU / LFU + leaf guard", { en: "Evict only ref_count == 0 leaf blocks in Radix topology", zh: "仅驱逐 ref_count == 0 的拓扑叶块，根除孤儿块" }] },
              { cells: [{ en: "Swapping / thrashing", zh: "对换 / 抖动" }, "Recompute / Pinned CPU Swap", { en: "LIFO overload protection (80 ms pinned PCIe copy)", zh: "过载 LIFO 保护（80 ms 锁页 PCIe 对换零重算）" }] },
            ],
          },
        ],
        findings: [
          {
            title: { en: "Continuous batching cuts both latency and padding VRAM", zh: "连续批处理同步降延迟并省 Padding 显存" },
            body: {
              en: "On real L4 Qwen2.5-3B, iteration-level batching removes head-of-line blocking (**1.93×** saturated throughput, **−41.8×** P50 TTFT, **−63.8×** P99 TTFT at 1.5 rps) and saves 85–99 MB of static-padding peak VRAM.",
              zh: "在真机 L4 上，迭代级调度彻底消除队头阻塞（饱和吞吐 **1.93×**、P50 TTFT 降 **41.8×**、1.5 rps 下 P99 降 **63.8×**），同时额外省去 85–99 MB 静态 Padding 峰值显存。",
            },
          },
          {
            title: { en: "GQA makes pinned CPU Swap outperform Recompute", zh: "GQA 小 KV 使真机锁页 Swap 优于 Recompute" },
            body: {
              en: "Because Qwen2.5-3B uses 2 KV heads (`36 KB/token`), swapping 268 blocks over pinned PCIe takes only **80.0 ms** (~1.88 GB/s Layer-Major slice bandwidth) and avoids 2,059 recomputed tokens, beating Recompute on both throughput and P99 latency.",
              zh: "得益于 Qwen2.5-3B 的 GQA 仅 2 个 KV 头（`36 KB/tok`），268 块锁页 PCIe 对换仅需 **80.0 ms** 即省去 2,059 token 重算，吞吐与 P99 尾延迟双胜（改 Block-Major + 异步 Stream 可进一步提速）。",
            },
          },
        ],
      },
      links: [{ type: "private" }],
    },

    /* ================= P3 · VLM-Hallucination-Probe ================= */
    {
      id: "vlm-hallucination-probe",
      title: {
        en: "VLM-Hallucination-Probe: Visual-Token Compression vs. Hallucination Tax on Qwen2.5-VL",
        zh: "VLM-Hallucination-Probe：Qwen2.5-VL 视觉 Token 压缩与视觉幻觉税分析",
      },
      coverIndex: 1, // vlm-l4-pareto.webp
      meta: "Qwen2.5-VL-3B-Instruct (BF16) · FastV / ToMe / 2D-Uniform / Random · 13,000 L4 Inferences · 81 pytest tests",
      venue: { en: "Multimodal Research Project, 2026", zh: "多模态科研项目 · 2026" },
      badges: [
        { text: { en: "Real GPU (L4 · 13,000 Runs)", zh: "真机实测 (L4 · 13,000 次)" }, tone: "success" },
      ],
      summary: {
        en: "An inference-time visual-token compression and hallucination-tax probe for Qwen2.5-VL-3B-Instruct (3D M-RoPE + dynamic resolution), completing 18 core configs + 2 A/B verifications × 650 samples = 13,000 real L4 inferences plus 3-resolution profiling (448² / 672² / 1120² up to 1,600 visual tokens). Reveals sharp coarse-vs-fine collapse (ToMe r=0.10 keeps 72.9% POPE F1 yet crashes FineGrain to 29.5%), a FastV K=4 layer optimum (86.87% POPE F1, 60.6% KV saved), +44.0% OCR recovery via 2D grid-aware sampling, and 4.11× LLM Prefill speedup at 1120² capped at 1.32× end-to-end by the 70% ViT wall.",
        zh: "面向 Qwen2.5-VL-3B-Instruct（3D M-RoPE + 动态分辨率）的推理期视觉 Token 压缩与「视觉幻觉税」评测实验台，在 Colab L4 上完成 18 组主消融 + 2 组真机 A/B 补测 × 650 样本 = 13,000 次真实推理及 3 档真机分辨率剖析（448² / 672² / 1120² 达 1,600 视觉 Token）。揭示了剧烈的粗/细粒度剪刀差（ToMe r=0.10 POPE 仍有 72.9% 但 FineGrain 崩至 29.5%）、FastV K=4 最优层位（86.87% POPE F1，省 60.6% KV）、2D 网格采样修复带来 +44.0% OCR 暴涨，以及 1120² 下 LLM Prefill 4.11× 提速却被占 70% 的 ViT 墙钳制在端到端 1.32×。",
      },
      highlights: [
        {
          en: "**Synchronized 3D M-RoPE & SDPA-native FastV:** Atomically slices `position_ids [3,B,L]` and `(cos, sin)` on `dim = −2` with explicit decode positions `last_pos + s`; all 36 layers stay on SDPA with heterogeneous per-layer KV lengths and preserved Qwen2.5 Q/K bias.",
          zh: "**3D M-RoPE 同步切片 + 原生 SDPA FastV：** 沿 `dim = −2` 原子切片 `position_ids` 与 `(cos, sin)` 并显式维护解码位置修复 `rope_deltas` 倒退；全 36 层保持 SDPA 与层间异构 KV 长度并保留 Q/K bias。",
        },
        {
          en: "**Coarse-vs-fine scissor gap & real-GPU 2D A/B closure:** Exposes ToMe duplicate-object cosine merging collapse (Counting EM 40% → 0.0%, MAE 4.90) vs. FastV 100.0% Micro-OCR down to `r=0.10`; upgrading 1D stride=4 aliasing to 2D `12×12` sampling recovers **+44.0% OCR** (20% → 64%) and **+21.5% FineGrain Macro** (38.0% → 59.5%) on L4.",
          zh: "**粗细粒度剪刀差与 2D 混叠真机 A/B 闭环：** 揭穿 ToMe 同类合并计数坍塌（EM 40% → 0.0%，MAE 4.90）与 FastV `r=0.10` 稳守 100% Micro-OCR；将 1D 混叠升级为 2D `12×12` 采样后同机 L4 补测 **OCR +44.0%（20% → 64%）**、**FineGrain +21.5%（38.0% → 59.5%）**。",
        },
        {
          en: "**1120² (1,600-tok) Amdahl wall & staged LLM VRAM:** At `1120×1120`, pruning achieves **2.93×–4.11×** LLM Prefill speedup, **88.3%** KV savings, and **−158.4 MB** real `llm_peak_vram_mb` drop at B=1, while ViT latency (483 ms ≈ 70%) caps end-to-end TTFT speedup at **1.25×–1.32×**.",
          zh: "**1120²（1,600 tok）Amdahl 墙与分阶段 LLM 显存实测：** `1120×1120` 下 LLM Prefill 爆发 **2.93×–4.11×** 提速、KV 省 **88.3%**、独立观测的 `llm_peak_vram_mb` 实降 **−158.4 MB**，但 ViT 耗时（483 ms ≈ 70%）将端到端 TTFT 钳制在 **1.25×–1.32×**。",
        },
      ],
      figures: [
        {
          src: "assets/figures/vlm-architecture.svg",
          tab: { en: "Architecture", zh: "系统架构" },
          tag: { en: "Diagram", zh: "架构图" },
          caption: {
            en: "Pipeline: protected text spans, three compression branches (layer-0, layer-K FastV, baseline), synchronized 3D M-RoPE slicing, explicit decode, and dual-benchmark profiler.",
            zh: "流水线：受保护文本段、三条压缩分支（Layer-0、Layer-K FastV、基线）、3D M-RoPE 同步切片、显式解码与双基准性能剖析层。",
          },
        },
        {
          src: "assets/figures/vlm-l4-pareto.webp",
          tab: { en: "L4 · Pareto", zh: "L4 · 帕累托" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Colab L4 real Qwen2.5-VL-3B (18 configs × 650 samples): KV savings / TTFT vs. POPE F1 and FineGrain Macro accuracy.",
            zh: "Colab L4 真机 Qwen2.5-VL-3B（18 组 × 650 样本）：KV 节省 / TTFT vs POPE F1 与 FineGrain Macro 帕累托前沿。",
          },
        },
        {
          src: "assets/figures/vlm-l4-coarse-vs-fine.webp",
          tab: { en: "L4 · Coarse vs Fine", zh: "L4 · 粗细粒度" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "Coarse (POPE) vs. fine-grained (Counting / Micro-OCR / Spatial / CF-Acc) degradation scissor gap across retention ratios.",
            zh: "不同保留率下粗粒度（POPE）vs 细粒度（计数 / 微缩 OCR / 空间 / 反事实遮挡）退化剪刀差。",
          },
        },
        {
          src: "assets/figures/vlm-l4-yes-ratio.webp",
          tab: { en: "L4 · Yes-Ratio", zh: "L4 · Yes 偏置" },
          tag: { en: "Real GPU · L4", zh: "真机 · L4" },
          caption: {
            en: "POPE split-wise drop (Random / Popular / Adversarial) and left-skewed Yes-Ratio (40.2% → 30.4%, Omission Blindness FN dominance).",
            zh: "POPE 三档难度掉分与左偏 Yes-Ratio 漂移（40.2% → 30.4%，揭示保守型 VLM 的视觉盲区漏检 FN 主导机制）。",
          },
        },
      ],
      details: {
        tables: [
          {
            title: { en: "Colab L4 Real Qwen2.5-VL-3B-Instruct (BF16) · Selected Highlights from All 18 Runs", zh: "Colab L4 真机 Qwen2.5-VL-3B-Instruct (BF16) · 全量 18 组代表配置亮点" },
            columns: [
              { en: "Config", zh: "配置" }, "r", { en: "KV Saved", zh: "KV 节省" },
              "POPE F1", "Yes-Ratio", "FG Macro", { en: "Count EM (MAE)", zh: "计数 (MAE)" }, "OCR", "Spatial", "CF-Acc",
            ],
            numericFrom: 1,
            rows: [
              { cells: ["baseline_r1.00", "1.00", "0.0%", "85.22", "40.2%", "81.50", "40.0 (0.94)", "100.0", "98.0", "88.0"] },
              { cells: ["fastv_k2_r0.50", "0.50", "42.9%", "86.76", "40.7%", "83.50", "48.0 (0.80)", "100.0", "98.0", "88.0"], tone: "best" },
              { cells: ["fastv_k4_r0.25", "0.25", "60.6%", "86.87", "43.1%", "77.00", "26.0 (1.44)", "100.0", "98.0", "84.0"], tone: "best" },
              { cells: ["fastv_k2_r0.25", "0.25", "64.4%", "79.79", "35.8%", "78.00", "24.0 (1.54)", "100.0", "100.0", "88.0"] },
              { cells: ["fastv_k8_r0.25", "0.25", "53.0%", "80.31", "34.7%", "72.00", "6.0 (3.06)", "100.0", "98.0", "84.0"] },
              { cells: ["fastv_k2_r0.10", "0.10", "77.2%", "71.82", "30.4%", "65.00", "4.0 (3.86)", "100.0", "92.0", "64.0"] },
              { cells: ["tome_merge_r0.50", "0.50", "45.4%", "83.21", "38.7%", "66.00", "2.0 (2.64)", "94.0", "96.0", "72.0"] },
              { cells: ["tome_merge_r0.25", "0.25", "68.2%", "80.00", "36.7%", "50.50", "0.0 (4.12)", "48.0", "82.0", "72.0"] },
              { cells: ["tome_merge_r0.10", "0.10", "81.8%", "72.88", "31.1%", "29.50", "0.0 (4.90)", "30.0", "68.0", "20.0"], tone: "bad" },
              { cells: ["random_r0.25", "0.25", "68.2%", "81.52", "37.8%", "50.50", "2.0 (2.48)", "60.0", "92.0", "48.0"] },
              { cells: ["uniform_stride_r0.25†", "0.25", "68.2%", "80.80", "39.1%", "38.00", "4.0 (2.76)", "20.0", "80.0", "48.0"] },
              { cells: ["uniform_stride_2d_r0.25★", "0.25", "68.2%", "82.88", "40.2%", "59.50", "6.0 (2.00)", "64.0", "88.0", "80.0"], tone: "best" },
              { cells: ["fastv_k2_last_r0.25★", "0.25", "64.4%", "80.31", "36.2%", "79.50", "30.0 (1.28)", "100.0", "100.0", "88.0"] },
            ],
            note: {
              en: "Unit: % (except r & MAE). POPE N=450 (±3.1% 95% CI, 0.0% unparseable); FineGrain N=200 (50/task, 25 paired CF). †1D stride=4 vertical aliasing; ★real-GPU L4 A/B verification (2D stride lifts OCR +44.0%, CF-Acc +32.0%, FG +21.5%; last_token slightly edges post_vision_mean at FG 79.5% vs. 78.0%).",
              zh: "单位：%（r 与 MAE 除外）。POPE N=450（95% CI ±3.1%，不可解析率 0.0%）；FineGrain N=200（每类 50 题、25 对反事实）。†旧 1D 竖直混叠；★同机 L4 补测 A/B 对照（2D 采样使 OCR +44.0%、CF-Acc +32.0%、FG +21.5%，确立 FastV >> 2D Uniform > Random ≈ ToMe >> 1D 清晰层级；`last_token` 略优于 `post_vision_mean`）。",
            },
          },
          {
            title: { en: "System Profiling on Colab L4 (B=1, BF16): 448² / 672² / 1120² (1,600 Visual Tokens)", zh: "Colab L4 三档真机分辨率剖析（B=1, BF16）：448² / 672² / 1120²（1,600 视觉 Token）" },
            columns: [{ en: "Resolution (Vis Tok)", zh: "分辨率 (视觉 Token)" }, { en: "Setting", zh: "对比配置" }, "ViT (ms)", "LLM Prefill (ms)", "TTFT (ms)", { en: "Prefill Speedup", zh: "Prefill 提速" }, { en: "TTFT Speedup", zh: "端到端提速" }, { en: "KV Saved", zh: "KV 节省" }, { en: "LLM Peak ΔVRAM", zh: "LLM 显存变化" }],
            numericFrom: 2,
            rows: [
              { cells: ["448² (256 → 128)", "fastv_k2_r0.50", "70.2 (58%)", "50.8 → 51.2", "122.7 → 121.4", "0.99×", "1.01×", "42.1%", "−9.5 MB"] },
              { cells: ["448² (256 → 26)", "tome_merge_r0.10", "70.8 (57%)", "50.8 → 53.3", "122.7 → 124.0", "0.95×", "0.99×", "80.1%", "−18.8 MB"] },
              { cells: ["672² (576 → 144)", "uniform_r0.25", "144.5 (75%)", "78.5 → 48.7", "223.2 → 193.1", "1.61×", "1.16×", "71.2%", "−47.6 MB"] },
              { cells: ["1120² (1600 → 400)", "fastv_k2_r0.25", "480.4 (70%)", "208.2 → 71.0", "690.9 → 551.5", "2.93×", "1.25×", "69.5%", "−54.2 MB"], tone: "best" },
              { cells: ["1120² (1600 → 160)", "fastv_k2_r0.10", "474.6 (70%)", "208.2 → 56.4", "690.9 → 531.0", "3.69×", "1.30×", "83.4%", "−54.2 MB"], tone: "best" },
              { cells: ["1120² (1600 → 160)", "tome_merge_r0.10", "482.9 (70%)", "208.2 → 54.9", "690.9 → 537.9", "3.79×", "1.28×", "88.3%", "−106.5 MB"] },
              { cells: ["1120² (1600 → 160)", "uniform_r0.10", "473.9 (70%)", "208.2 → 50.6", "690.9 → 524.5", "4.11×", "1.32×", "88.3%", "−158.4 MB"], tone: "best" },
            ],
            note: {
              en: "Exact additive median-run triplets (ViT + LLM == TTFT). Total peak VRAM (7,364–7,637 MB) is masked by pre-pruning ViT activations, while post-ViT staged llm_peak_vram_mb cleanly reveals −54.2 / −106.5 / −158.4 MB real savings at 1120² (B=1).",
              zh: "严格可加中位数单次三元组（`ViT + LLM == TTFT`）。总峰值显存（7,364–7,637 MB）被剪枝前 ViT 激活掩蔽，ViT 后独立观测的 `llm_peak_vram_mb` 在 1120²（B=1）下实测直降 −54.2 / −106.5 / −158.4 MB。",
            },
          },
        ],
        findings: [
          {
            title: { en: "50% lossless window & FastV K=4 inverted-U layer optimum", zh: "50% 压缩无损窗口与 FastV K=4 倒 U 型最优层位" },
            body: {
              en: "`fastv_k2_r0.50` (42.9% KV saved) is statistically lossless on both POPE (86.76% vs. 85.22%) and FineGrain (83.50% vs. 81.50%). At aggressive 75% pruning (`r=0.25`), delaying pruning from `K=2` to `K=4` boosts POPE F1 **+7.08%** (79.79% → **86.87%**, 60.6% KV saved), while `K=8` regresses to 80.31%.",
              zh: "`fastv_k2_r0.50`（省 42.9% KV）在 POPE（86.76%）与 FineGrain（83.50%）上保持统计无损；激进 75% 剪枝下将层位从 `K=2` 移至 `K=4` 使 POPE F1 显著跃升 **+7.08%** 至 **86.87%**（省 60.6% KV），而延后至 `K=8` 回落至 80.31%。",
            },
          },
          {
            title: { en: "Omission blindness (FN) dominates conservative modern VLMs", zh: "保守型现代 VLM 的核心代价是漏检盲区（FN）" },
            body: {
              en: "Unlike sycophantic LLaVA-1.5 (Yes-Ratio >70% under compression), Qwen2.5-VL keeps Precision ~94.9% while Recall drops 76.9% → 57.8% and Yes-Ratio skews left (40.2% → 30.4%); similarly, CF-Acc drops (88% → 20%–64%) are driven by missing small objects on positive frames rather than occluded false positives (Occ-FPR stays 8%–12%).",
              zh: "与高压缩下狂答 Yes 的老版 LLaVA 不同，Qwen2.5-VL 的 Precision 稳守 ~94.9%，但 Recall 从 76.9% 跌至 57.8%、Yes-Ratio 左偏至 30.4%；反事实 `CF-Acc` 下滑同样由正例图漏检小目标（FN）主导，而非遮挡假阳性暴涨（`Occ-FPR` 稳在 8%–12%）。",
            },
          },
          {
            title: { en: "From short-sequence slowdown to 1120² 4.11× LLM speedup & 70% ViT wall", zh: "从短序列负加速到 1120² 4.11× LLM 爆发与 70% ViT 墙" },
            body: {
              en: "At `448²` (256 tokens), FastV extra Q/K projections and 8-round ToMe loops cause 0.95×–0.99× slowdowns; at `1120²` (1,600 tokens), LLM Prefill jumps to **2.93×–4.11×** with **−54.2 to −158.4 MB** staged `llm_peak_vram_mb` savings, yet super-linear ViT scaling (72 → 145 → 483 ms, **70%** of TTFT) caps end-to-end speedup at **1.25×–1.32×**, motivating joint ViT+LLM pruning.",
              zh: "`448²` 下 FastV 额外投影与 ToMe 8 轮循环导致 0.95×–0.99× 负加速；升至 `1120²`（1,600 tok）后 LLM Prefill 爆发至 **2.93×–4.11×**、`llm_peak_vram_mb` 实降 **−54.2 至 −158.4 MB**，但 ViT 超线性膨胀（72 → 145 → 483 ms，占 TTFT **70%**）将端到端提速钳制在 **1.25×–1.32×**，铁证未来必走 ViT+LLM 联合剪枝。",
            },
          },
        ],
      },
      links: [{ type: "private" }],
    },
  ],
};
