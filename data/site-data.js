/* =============================================================================
 *  site-data.js — THE ONLY FILE YOU NEED TO EDIT
 *  -----------------------------------------------------------------------------
 *  所有文案 / 数字 / 图表路径都在这里。视图层（js/*.js）不包含任何内容硬编码。
 *  双语字段写法：{ en: "English", zh: "中文" }；纯字符串则中英文共用。
 *  行内富文本：**加粗**、`等宽代码`。
 *  ⚠️ 快速替换个人信息：只改下面 PROFILE 区块（姓名 / 学校 / 邮箱 / 头像 / CV）。
 * ========================================================================== */

export default {
  /* ───────────────────────────── META ───────────────────────────── */
  meta: {
    lastUpdated: "2026-12-26",
    siteUrl: "https://rust0401.github.io",
    defaultLang: "auto", // "auto" | "zh" | "en"  (auto = 跟随浏览器语言)
    title: { en: "Your Name · CS Research Homepage", zh: "你的姓名 · 计算机科研主页" },
    description: {
      en: "Undergraduate CS researcher: LLM post-training (RLVR), AI infra (paged KV cache), efficient multimodal inference.",
      zh: "计算机本科生科研主页：大模型后训练（RLVR）、AI Infra（页式 KV Cache）、多模态高效推理。",
    },
  },

  /* ──────────────────────── PROFILE（10 秒替换区）─────────────────────── */
  profile: {
    name: { en: "Your Name", zh: "你的姓名" },
    // 另一种语言的名字，显示在主名字旁（可留空 ""）
    altName: { en: "你的姓名", zh: "Your Name" },
    avatar: "assets/img/avatar-placeholder.svg", // 换成 assets/img/avatar.jpg（建议 400×400 正方形）
    position: {
      en: "B.Eng. Candidate (Junior Year), Computer Science and Technology",
      zh: "计算机科学与技术 · 本科三年级",
    },
    affiliation: { en: "[Your University]", zh: "[你的学校]" },
    email: "yourname@example.com",
    github: "https://github.com/Rust0401",
    cv: "", // 例如 "assets/cv/CV.pdf"；留空则显示 “CV on request”
    bio: {
      en: "I am a junior undergraduate in Computer Science and Technology at [Your University], preparing for graduate study in CS. I build small, **rigorously controlled** research-engineering systems on a single GPU to study how LLMs are post-trained, served, and compressed — caring about **measurable trade-offs** rather than single leaderboard numbers. Current questions: when does RL with verifiable rewards (RLVR) improve reasoning *without* paying an alignment tax; how OS-style paging and scheduling shape LLM serving efficiency; and how much visual hallucination is the price of faster multimodal inference.",
      zh: "我是 [你的学校] 计算机科学与技术专业大三本科生，正在备考计算机方向研究生。我习惯在单张 GPU 上搭建**严格控制变量**的小型科研工程系统，研究大模型如何被后训练、如何被高效部署、以及如何被压缩加速——更关心**可量化的权衡**，而非单一榜单分数。当前关注：基于可验证奖励的强化学习（RLVR）何时能在不付出对齐税的前提下提升推理；操作系统式的分页与调度如何决定 LLM 推理服务效率；以及多模态推理加速要以多少视觉幻觉为代价。",
    },
    seeking: {
      en: "Open to research discussions and graduate supervision opportunities.",
      zh: "欢迎老师与同学交流科研问题，期待加入课题组开展研究生阶段科研。",
    },
    interests: [
      { label: { en: "LLM Post-Training & Alignment Tax", zh: "大模型后训练与对齐税" }, keys: "RLVR · SFT / DPO / GRPO", tone: "navy" },
      { label: { en: "AI Infra & Paged KV Cache", zh: "AI Infra 与页式 KV Cache" }, keys: "PagedAttention · Continuous Batching", tone: "teal" },
      { label: { en: "Multimodal Efficiency & Hallucination", zh: "多模态高效推理与视觉幻觉" }, keys: "FastV · ToMe · POPE", tone: "slate" },
    ],
  },

  /* ─────────────── HERO「核心结果速览」（全部来自真机实测）─────────────── */
  highlights: [
    { value: "+28.0%", label: { en: "GSM8K gain with only **32** RL prompts (GRPO · Qwen2.5-1.5B · T4)", zh: "GRPO 仅用 **32** 道训练题的 GSM8K 提分（1.5B · T4）" } },
    { value: "0.0%", label: { en: "Alignment tax of GRPO on **both** 1.5B and 3B", zh: "GRPO 在 1.5B 与 3B 上的对齐税**均为零**" } },
    { value: "2.28 GB", label: { en: "Peak VRAM of the 3B GRPO run (4-bit QLoRA · L4)", zh: "3B GRPO 训练峰值显存（4-bit QLoRA · L4）" } },
    { value: "500", label: { en: "Held-out eval items per 3B run (GSM8K 250 · ARC 150 · Format 100)", zh: "3B 每组评测题量（GSM8K 250 · ARC 150 · Format 100）" } },
  ],

  /* ───────────────────────── UI LABELS ───────────────────────── */
  ui: {
    nav: {
      about: { en: "About", zh: "简介" },
      methodology: { en: "Methodology", zh: "方法论" },
      projects: { en: "Projects", zh: "项目" },
      stack: { en: "Stack", zh: "技术栈" },
      contact: { en: "Contact", zh: "联系" },
    },
    sections: {
      methodology: { en: "Research Philosophy", zh: "科研方法论" },
      methodologySub: { en: "Four habits I hold every experiment to.", zh: "我对每个实验坚持的四条工程纪律。" },
      projects: { en: "Selected Research Engineering Projects", zh: "代表性科研工程项目" },
      projectsSub: {
        en: "Each project is a controlled testbed: same budget, one variable at a time, deterministic scoring. Simulated numbers are always labelled as such.",
        zh: "每个项目都是一台受控实验台：同等预算、单变量消融、确定性判分。凡仿真数据均明确标注。",
      },
      stack: { en: "Technical Stack & Core Foundations", zh: "技术栈与核心基础" },
    },
    glance: { en: "At a glance", zh: "核心结果速览" },
    interests: { en: "Research Interests", zh: "研究兴趣" },
    figures: { en: "Figures", zh: "图表" },
    enlarge: { en: "Click to enlarge", zh: "点击放大" },
    showDetails: { en: "Show experiment details & metrics", zh: "展开实验细节与核心指标" },
    hideDetails: { en: "Hide details", zh: "收起细节" },
    keyFindings: { en: "Key findings", zh: "核心发现" },
    setup: { en: "Controlled setup", zh: "控制变量设置" },
    pendingRow: { en: "queued", zh: "排队中" },
    pendingFigure: { en: "Real-GPU figure pending", zh: "真机图表待更新" },
    cvOnRequest: { en: "CV on request", zh: "简历（可索取）" },
    lastUpdated: { en: "Last updated", zh: "最后更新" },
    builtWith: {
      en: "Plain HTML · CSS · JS on GitHub Pages — no trackers, no external fonts.",
      zh: "纯 HTML · CSS · JS 托管于 GitHub Pages —— 无追踪脚本、无外部字体。",
    },
    lightbox: {
      close: { en: "Close", zh: "关闭" },
      prev: { en: "Previous", zh: "上一张" },
      next: { en: "Next", zh: "下一张" },
      original: { en: "Open original", zh: "查看原图" },
    },
    theme: { en: "Toggle dark mode", zh: "切换深色模式" },
    menu: { en: "Menu", zh: "菜单" },
  },

  /* ──────────────────── RESEARCH PHILOSOPHY（4 卡片）──────────────────── */
  methodology: [
    {
      title: { en: "Strict Controlled Ablations", zh: "严格控制变量消融" },
      body: {
        en: "Same base model, same 4-bit QLoRA budget (`r=16, α=32`), same 160-prompt stratified pool, same judge — only the training paradigm changes.",
        zh: "同一基座、同一 4-bit QLoRA 预算（`r=16, α=32`）、同一 160 题分层题池、同一判分器——只改变训练范式这一个变量。",
      },
    },
    {
      title: { en: "Deterministic Verifiers", zh: "确定性规则判分" },
      body: {
        en: "Rule-based judges (`Decimal/Fraction` numeric equivalence, strict XML, word-boundary parsers with unparseable tracking) — no LLM-as-judge bias, hard to reward-hack.",
        zh: "基于规则的判分器（`Decimal/Fraction` 精确数值等价、严格 XML 校验、词边界解析并统计不可解析率）——无 LLM 裁判偏差，难以 Reward Hacking。",
      },
    },
    {
      title: { en: "Single-GPU Real Profiling", zh: "单卡真机性能剖析" },
      body: {
        en: "Claims are measured on Colab T4 / L4: peak VRAM from the CUDA allocator, wall-clock, TTFT / TPOT via CUDA events. Simulator outputs are explicitly labelled.",
        zh: "结论在 Colab T4 / L4 真机上测得：CUDA 分配器峰值显存、端到端耗时、CUDA Event 计时的 TTFT / TPOT；仿真结果一律显式标注。",
      },
    },
    {
      title: { en: "OS & CS Fundamentals", zh: "操作系统与 408 基础" },
      body: {
        en: "Paging, copy-on-write, page replacement and swapping from 408 OS re-implemented as KV-cache mechanisms, with conservation invariants audited in unit tests.",
        zh: "把 408 操作系统中的分页、写时复制、页面置换与对换落地为 KV Cache 机制，并以单元测试审计物理块守恒等不变式。",
      },
    },
  ],

  /* ─────────────────────────── PROJECTS ─────────────────────────── */
  projects: [
    /* ====================== P1 · PostTrain-Lab ====================== */
    {
      id: "posttrain-lab",
      title: "PostTrain-Lab",
      subtitle: {
        en: "SFT vs. DPO vs. GRPO under one budget — measuring reasoning gain against alignment tax",
        zh: "同一预算下的 SFT / DPO / GRPO 对比——度量推理提分与对齐税的权衡",
      },
      status: { kind: "done", label: { en: "Completed · Real GPU (T4 / L4)", zh: "已完成 · 真机实测（T4 / L4）" } },
      meta: "Qwen2.5-1.5B / 3B-Instruct · TRL 1.x · PEFT · 4-bit QLoRA (NF4) · Colab T4 / L4",
      badges: [
        { value: "+28.0%", label: { en: "GSM8K · 1.5B GRPO · 32 prompts", zh: "GSM8K · 1.5B GRPO · 32 题" }, tone: "teal" },
        { value: "0.0%", label: { en: "Alignment tax · GRPO (1.5B & 3B)", zh: "对齐税 · GRPO（1.5B 与 3B）" }, tone: "teal" },
        { value: "75.2%", label: { en: "GSM8K · 3B GRPO (+1.6, only gain)", zh: "GSM8K · 3B GRPO（+1.6，唯一正提分）" }, tone: "navy" },
        { value: "2.28 GB", label: { en: "Peak VRAM · 3B GRPO on L4", zh: "峰值显存 · 3B GRPO（L4）" }, tone: "navy" },
        { value: "−14.0%", label: { en: "3B SFT · CoT compression (+4.8% tax)", zh: "3B SFT · 思维链压缩（税 +4.8%）" }, tone: "warn" },
      ],
      summary: {
        en: "A modular post-training testbed that compares **SFT**, **DPO** and **GRPO (RLVR)** on math reasoning while simultaneously auditing the **alignment tax** — the loss of general knowledge (ARC-Challenge) and general instruction following (Format-100) caused by specialised training.",
        zh: "一个模块化后训练实验台：在数学推理上横向对比 **SFT**、**DPO** 与 **GRPO（RLVR）**，并同步体检**对齐税**——专项训练对通用知识（ARC-Challenge）与通用指令遵循（Format-100）造成的退化。",
      },
      highlights: [
        {
          en: "**Cross-scale reversal.** On a weak 1.5B base, all methods help and GRPO leads (+28.0% with 32 prompts, 0.0% tax). On a strong 3B base, off-policy SFT *hurts* (−14.0%) and DPO collapses on format, while GRPO is the only method that improves (73.6% → 75.2%) at 0.0% tax — the Pareto-optimal point.",
          zh: "**跨尺寸反转。** 1.5B 弱基座上三种方法都提分，GRPO 最优（32 题 +28.0%，0.0% 税）；3B 强基座上 Off-policy SFT 反而**掉分**（−14.0%）、DPO 格式崩溃，GRPO 是唯一正提分方法（73.6% → 75.2%）且 0.0% 对齐税——帕累托最优解。",
        },
        {
          en: "**One verifier, three pipelines.** A single rule-based judge serves GRPO online rewards, DPO on-policy pair mining, and offline evaluation, so training signal and test metric can never disagree.",
          zh: "**一个判分器贯穿三条链路。** 同一规则判分器同时服务 GRPO 在线奖励、DPO On-policy 偏好对筛选与离线评测，训练信号与评测口径严格一致。",
        },
        {
          en: "**Tax decomposition.** ARC *strict* vs. *knowledge-only* scoring plus a tag-leak rate separates true forgetting from template rigidity.",
          zh: "**对齐税拆解。** ARC「严格」与「纯知识」双轨判分 + 标签泄露率，区分真遗忘与模板僵化。",
        },
      ],
      figures: [
        { src: "assets/figures/pt-architecture.webp", tab: { en: "Architecture", zh: "系统架构" }, tag: { en: "System diagram", zh: "架构图" }, kind: "diagram",
          caption: { en: "End-to-end architecture: config hub → stratified data pipeline → shared QLoRA base → SFT / DPO / GRPO trainers → unified 3-benchmark evaluation → reporting. (Diagram labels in Chinese.)", zh: "端到端系统架构：配置中枢 → 难度分层数据管道 → 共享 QLoRA 底座 → SFT / DPO / GRPO 三训练器 → 统一三科评测 → 制表出图。" } },
        { src: "assets/figures/pt-3b-exp1.webp", tab: { en: "3B · Exp 1", zh: "3B · 实验 1" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "Qwen2.5-3B-Instruct on L4 (500 held-out items): GSM8K accuracy, strict format rate, ARC-Challenge and Format-100 for Base / SFT / DPO / GRPO.", zh: "Qwen2.5-3B-Instruct（L4，500 题留出评测）：Base / SFT / DPO / GRPO 的 GSM8K 准确率、严格格式率、ARC-Challenge 与 Format-100。" } },
        { src: "assets/figures/pt-3b-pareto.webp", tab: { en: "3B · Pareto", zh: "3B · 帕累托" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "Reasoning gain vs. alignment tax (3B). Upper-left is better: GRPO is the only run above the origin with zero tax.", zh: "推理提分 vs 对齐税（3B）。越靠左上越优：GRPO 是唯一位于原点上方且零税的方法。" } },
        { src: "assets/figures/pt-3b-grpo-curve.webp", tab: { en: "GRPO dynamics", zh: "GRPO 曲线" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "GRPO 3B training dynamics over 80 optimizer steps: total reward, strict-format reward, mean completion length (well under the 320-token cap) and KL to the reference policy.", zh: "GRPO 3B 训练动态（80 步）：总奖励、严格格式奖励、平均生成长度（远低于 320 token 截断上限）与相对参考策略的 KL 散度。" } },
        { src: "assets/figures/pt-1p5b-pareto.webp", tab: { en: "1.5B · Pareto", zh: "1.5B · 帕累托" }, tag: { en: "Real GPU · T4", zh: "真机 · T4" }, kind: "real",
          caption: { en: "Reasoning gain vs. alignment tax on Qwen2.5-1.5B-Instruct (T4, debug tier). GRPO reaches +28.0% with 32 prompts at 0.0% tax.", zh: "Qwen2.5-1.5B-Instruct（T4，debug 档）推理提分 vs 对齐税：GRPO 仅 32 题 +28.0%，对齐税 0.0%。" } },
      ],
      details: {
        formula: {
          label: { en: "Metric definition", zh: "指标定义" },
          text: "AlignmentTax = Acc_general(Base) − Acc_general(PostTrained),   Acc_general = ½ · (ARC_strict + Format-100)",
        },
        setup: [
          { k: { en: "Base models", zh: "基座模型" }, v: "Qwen2.5-1.5B-Instruct (T4 · fp16) · Qwen2.5-3B-Instruct (L4 · bf16)" },
          { k: { en: "Adapter", zh: "适配器" }, v: "4-bit NF4 + double quant · LoRA r=16, α=32 · 7 projections (attn ×4 + MLP ×3)" },
          { k: { en: "Train pool (3B)", zh: "训练题池（3B）" }, v: "160 difficulty-stratified GSM8K-train prompts, shared by SFT / DPO / GRPO" },
          { k: { en: "Eval (3B)", zh: "评测（3B）" }, v: "GSM8K-test 250 + ARC-Challenge 150 + Format-100 (5 rule families) · greedy decoding" },
          { k: "SFT", v: "lr 2e-4 · eff. batch 16 · 2 epochs · completion-only loss" },
          { k: "DPO", v: "β = 0.1 · lr 5e-5 · on-policy K=4 sampling → 145 verified pairs" },
          { k: "GRPO", v: "G = 4 · β = 0.04 · lr 5e-6 · reward = 0.2·format + 1.0·correct" },
        ],
        tables: [
          {
            title: { en: "Qwen2.5-3B-Instruct · NVIDIA L4 · 500-item evaluation (4 / 8 runs complete)", zh: "Qwen2.5-3B-Instruct · NVIDIA L4 · 500 题评测（已完成 4 / 8 组）" },
            columns: [
              { en: "Exp", zh: "实验" }, { en: "Run", zh: "实验名" }, { en: "Method", zh: "方法" }, { en: "Train", zh: "训练量" },
              "GSM8K", { en: "Gain", zh: "提分" }, { en: "Format", zh: "格式率" }, "ARC", "Format-100", { en: "Tax ↓", zh: "对齐税 ↓" },
            ],
            numericFrom: 4,
            rows: [
              { cells: ["1", "base_3b", "Base", "—", "73.6", "+0.0", "54.4", "84.0", "94.0", "+0.0"] },
              { cells: ["1", "sft_3b_160", "SFT", "160", "59.6", "−14.0", "99.6", "83.3", "85.0", "+4.8"], tone: "bad" },
              { cells: ["1", "dpo_3b_160", "DPO", "145 pairs", "42.0", "−31.6", "22.8", "84.7", "94.0", "−0.3"] },
              { cells: ["1", "grpo_3b_160", "GRPO", "160", "75.2", "+1.6", "61.2", "84.0", "94.0", "0.0"], tone: "best" },
              // ↓ Exp 2 / Exp 3：跑完后把 "pending: true" 删掉并填入数字即可
              { cells: ["2", "sft_3b_1000", "SFT r=16", "1,000", "", "", "", "", "", ""], pending: true },
              { cells: ["2", "sft_3b_full7k", "SFT r=16", "7,473", "", "", "", "", "", ""], pending: true },
              { cells: ["3", "sft_3b_1000_r8", "SFT r=8", "1,000", "", "", "", "", "", ""], pending: true },
              { cells: ["3", "sft_3b_1000_r64", "SFT r=64", "1,000", "", "", "", "", "", ""], pending: true },
            ],
            note: {
              en: "Exp 1 = paradigm ablation · Exp 2 = data-scale ablation (SFT 160 / 1K / 7.5K) · Exp 3 = LoRA-capacity ablation (r = 8 / 16 / 64, α = 2r). All numbers in %.",
              zh: "实验 1 = 训练范式消融 · 实验 2 = 数据规模消融（SFT 160 / 1K / 7.5K）· 实验 3 = LoRA 容量消融（r = 8 / 16 / 64，α = 2r）。单位均为 %。",
            },
          },
          {
            title: { en: "Qwen2.5-1.5B-Instruct · Tesla T4 · debug tier (smoke-scale evaluation)", zh: "Qwen2.5-1.5B-Instruct · Tesla T4 · debug 档（冒烟规模评测）" },
            columns: [
              { en: "Run", zh: "实验名" }, { en: "Method", zh: "方法" }, { en: "Train", zh: "训练量" }, { en: "Peak VRAM", zh: "峰值显存" },
              "GSM8K", { en: "Gain", zh: "提分" }, { en: "Format", zh: "格式率" }, "ARC", "Format-100", { en: "Tax ↓", zh: "对齐税 ↓" },
            ],
            numericFrom: 3,
            rows: [
              { cells: ["base", "Base", "—", "—", "22.0", "+0.0", "38.0", "63.3", "56.7", "+0.0"] },
              { cells: ["sft_debug", "SFT", "100", "1.42 GB", "38.0", "+16.0", "100.0", "63.3", "60.0", "−1.7"] },
              { cells: ["dpo_debug", "DPO", "94 pairs", "1.43 GB", "30.0", "+8.0", "90.0", "63.3", "63.3", "−3.3"] },
              { cells: ["grpo_debug", "GRPO", "32", "1.36 GB", "50.0", "+28.0", "88.0", "63.3", "56.7", "0.0"], tone: "best" },
            ],
            note: {
              en: "Debug tier uses a small held-out set (GSM8K 50 · ARC 30 · Format 30) — read as smoke-scale evidence that motivated the 3B study.",
              zh: "debug 档评测集较小（GSM8K 50 · ARC 30 · Format 30），定位为冒烟级证据，用于引出 3B 正式消融。",
            },
          },
        ],
        findings: [
          {
            title: { en: "Off-policy SFT compresses chain-of-thought on a strong base", zh: "Off-policy SFT 在强基座上压缩思维链" },
            body: {
              en: "The 3B base already writes long, numbered derivations. Fitting terse 3-line GSM8K reference solutions shortens its reasoning (GSM8K 73.6 → 59.6) and, without a KL anchor, costs **+4.8%** tax — Format-100 drops 9 points, `exact_bullets` 95% → 55%. Consistent with *SFT memorizes, RL generalizes*.",
              zh: "3B 基座本就会写详尽的分步推导；强制拟合 GSM8K 极简 3 行人工解答反而压缩了推理深度（GSM8K 73.6 → 59.6），且缺乏 KL 锚定带来 **+4.8%** 对齐税——Format-100 下降 9 分，`exact_bullets` 由 95% 跌至 55%。与「SFT 记忆、RL 泛化」的结论一致。",
            },
          },
          {
            title: { en: "DPO: zero tax, but likelihood displacement → length explosion", zh: "DPO：零对齐税，但似然偏移导致长度爆炸" },
            body: {
              en: "The reference-model KL anchor (β = 0.1) preserves general ability (tax **−0.3%**, ARC 84.7%). But `rewards/chosen` = −0.33 < 0: chosen and rejected likelihoods both fall, generations lengthen, and many correct derivations hit the 384-token cap before emitting `<answer>` (format 22.8%, eval time 457 s → 901 s).",
              zh: "参考模型 KL 锚定（β = 0.1）守住了通用能力（税 **−0.3%**，ARC 84.7%）。但 `rewards/chosen` = −0.33 < 0：chosen 与 rejected 概率同降，生成长度膨胀，大量已算对的推导在输出 `<answer>` 前撞上 384 token 截断（格式率 22.8%，评测耗时 457 s → 901 s）。",
            },
          },
          {
            title: { en: "GRPO is the Pareto-optimal point at both scales", zh: "GRPO 在两个尺寸上均为帕累托最优" },
            body: {
              en: "Online sampling (G = 4) + dual rule rewards + a tight KL (β = 0.04) keep completions at 170–220 tokens. With the same 160 prompts and **2.28 GB** peak VRAM, GRPO is the only positive gain on 3B (+1.6 → 75.2%), lifts strict format +6.8 points, and keeps ARC and Format-100 unchanged (**0.0%** tax).",
              zh: "在线采样（G = 4）+ 双规则奖励 + 紧 KL 约束（β = 0.04）将生成长度稳定在 170–220 token。相同 160 题、**2.28 GB** 峰值显存下，GRPO 是 3B 上唯一正提分方法（+1.6 → 75.2%），严格格式率 +6.8 分，ARC 与 Format-100 保持不变（**0.0%** 对齐税）。",
            },
          },
          {
            title: { en: "Next steps", zh: "下一步" },
            body: {
              en: "Relax eval `max_new_tokens` to 768 to disentangle truncation from reasoning errors; try length-normalised DPO / SimPO / RPO to suppress likelihood displacement; finish Exp 2 / 3.",
              zh: "评测期放宽 `max_new_tokens` 至 768，剥离截断与推理错误的归因；尝试长度归一化 DPO / SimPO / RPO 抑制似然偏移；补完实验 2 / 3。",
            },
          },
        ],
      },
      links: [{ type: "private", label: { en: "Code: Private Repo (Available upon Request)", zh: "Code：Private Repo（Available upon Request）" } }],
    },

    /* ====================== P2 · MiniKV-Engine ====================== */
    {
      id: "minikv-engine",
      title: "MiniKV-Engine",
      subtitle: {
        en: "A paged KV-cache & continuous-batching inference testbed — 408 OS memory management, applied to LLM serving",
        zh: "页式 KV Cache 与连续批处理推理调度实验台——把 408 操作系统内存管理用于 LLM 推理",
      },
      status: { kind: "progress", label: { en: "Engine complete · L4 benchmark pending", zh: "引擎已完成 · L4 真机压测待进行" } },
      meta: "Pure PyTorch Qwen2.5 runner (GQA · RoPE · SwiGLU) · aligned with nano-vllm / vLLM v1 design",
      badges: [
        { value: "0%", label: { en: "External frag. · Paged vs 55.5% Contiguous (sim)", zh: "外部碎片 · 页式 vs 连续 55.5%（仿真）" }, tone: "teal" },
        { value: "2.5×", label: { en: "Throughput · Continuous vs Static @20 req/s (sim)", zh: "吞吐 · 连续 vs 静态批 @20 req/s（仿真）" }, tone: "teal" },
        { value: "50.8%", label: { en: "Prefix block hit rate · LFU (sim)", zh: "前缀块命中率 · LFU（仿真）" }, tone: "navy" },
        { value: "< 1e-4", label: { en: "max |Δlogits| · Paged + Prefix vs SDPA (Tiny-Qwen2 test)", zh: "max |Δlogits| · 页式+前缀 vs SDPA（Tiny-Qwen2 单测）" }, tone: "navy" },
      ],
      summary: {
        en: "A lightweight inference engine that turns OS primitives — **page tables, reference-counted sharing, copy-on-write, page replacement and swapping** — into LLM serving mechanisms, with a static-vs-continuous scheduler, a contiguous-vs-paged KV manager and a prefix cache, all behind one runner interface (analytical Roofline simulator locally, real Qwen2.5 weights on Colab).",
        zh: "一个轻量推理引擎：把操作系统原语——**页表、引用计数共享、写时复制、页面置换与对换**——落地为 LLM 推理机制，包含静态/连续双模式调度器、连续/页式双模式 KV 管理器与前缀缓存，统一执行接口（本地 Roofline 解析仿真、Colab 上直载真实 Qwen2.5 权重）。",
      },
      highlights: [
        {
          en: "**PagedBlockManager:** physical block pool + per-sequence `BlockTable` (`pos // B`, `pos % B`), `ref_count` sharing, COW on the shared tail block, GPU ⇄ CPU block swap, and a block-conservation audit.",
          zh: "**PagedBlockManager：** 物理块池 + 每序列 `BlockTable`（`pos // B`、`pos % B`）、`ref_count` 共享、共享末块写时复制（COW）、GPU ⇄ CPU 块对换，以及物理块守恒审计。",
        },
        {
          en: "**Prefix cache:** deterministic chained `blake2b` block hashes with an **exact token-id re-check** against collisions (as in nano-vllm); only `ref_count == 0` blocks are evictable under pluggable FIFO / LRU / LFU.",
          zh: "**前缀缓存：** 确定性链式 `blake2b` 块哈希 + 命中后**二次 token_ids 精确校验**防碰撞（对照 nano-vllm）；仅 `ref_count == 0` 的块可被 FIFO / LRU / LFU 可插拔策略驱逐。",
        },
        {
          en: "**Scheduler:** request-level static batching vs iteration-level continuous batching with `WAITING / RUNNING / SWAPPED / FINISHED` states and LIFO preemption via Recompute or Swap.",
          zh: "**调度器：** Request 级静态批处理 vs Iteration 级连续批处理，`WAITING / RUNNING / SWAPPED / FINISHED` 四态队列，LIFO 抢占支持 Recompute 与 Swap 两种策略。",
        },
      ],
      figures: [
        { src: "assets/figures/kv-architecture.svg", tab: { en: "Architecture", zh: "系统架构" }, tag: { en: "System diagram", zh: "架构图" }, kind: "diagram",
          caption: { en: "One LLMEngine.step(): scheduler → KV manager ⇄ prefix cache → model runner → metrics, with the logical-to-physical block mapping and the OS-concept correspondence.", zh: "一次 LLMEngine.step()：调度器 → KV 管理器 ⇄ 前缀缓存 → 执行器 → 指标；附逻辑块到物理块映射与操作系统概念对照。" } },
        { src: "assets/figures/kv-sim-exp1-batching.webp", tab: { en: "Exp 1 · Batching", zh: "实验 1 · 批处理" }, tag: { en: "Roofline simulation", zh: "Roofline 仿真" }, kind: "sim",
          caption: { en: "Static vs continuous batching under Poisson arrivals (analytical L4 Roofline simulator, Qwen2.5-3B config): throughput and TTFT P50 / P99.", zh: "泊松到达下静态 vs 连续批处理（L4 Roofline 解析仿真，Qwen2.5-3B 配置）：吞吐与 TTFT P50 / P99。" } },
        { src: "assets/figures/kv-sim-exp2-paging.webp", tab: { en: "Exp 2 · Paging", zh: "实验 2 · 分页" }, tag: { en: "Roofline simulation", zh: "Roofline 仿真" }, kind: "sim",
          caption: { en: "Contiguous vs paged KV (B = 4…64): internal / external fragmentation, throughput and peak concurrency (simulated).", zh: "连续 vs 页式 KV（B = 4…64）：内部 / 外部碎片率、吞吐与峰值并发（仿真）。" } },
        { src: "assets/figures/kv-sim-exp3-prefix.webp", tab: { en: "Exp 3 · Prefix", zh: "实验 3 · 前缀" }, tag: { en: "Roofline simulation", zh: "Roofline 仿真" }, kind: "sim",
          caption: { en: "Prefix caching with FIFO / LRU / LFU eviction: block hit rate, prefill tokens saved and TTFT (simulated).", zh: "前缀缓存 + FIFO / LRU / LFU 驱逐：块命中率、Prefill 节省率与 TTFT（仿真）。" } },
        { src: "assets/figures/kv-sim-exp4-preemption.webp", tab: { en: "Exp 4 · Preempt", zh: "实验 4 · 抢占" }, tag: { en: "Roofline simulation", zh: "Roofline 仿真" }, kind: "sim",
          caption: { en: "Overload preemption: Recompute vs CPU Swap (simulated).", zh: "过载抢占：Recompute vs CPU Swap（仿真）。" } },
        // ↓ Colab L4 真机压测完成后：填 src、删掉 pending 即可
        { src: "", pending: true, tab: { en: "L4 · Real", zh: "L4 · 真机" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "Sim-to-real check on Colab L4 with Qwen2.5-3B-Instruct weights — benchmark scheduled.", zh: "Colab L4 + Qwen2.5-3B-Instruct 真实权重的 Sim-to-Real 校验——压测排期中。" } },
      ],
      details: {
        notice: {
          en: "All throughput / latency numbers below come from the analytical **Roofline simulator** (`MockModelRunner`, L4 parameters) and will be replaced by real L4 measurements.",
          zh: "以下吞吐 / 延迟数字均来自解析式 **Roofline 仿真器**（`MockModelRunner`，L4 参数），将由 L4 真机实测替换。",
        },
        tables: [
          {
            title: { en: "OS concept ↔ MiniKV-Engine mechanism", zh: "操作系统概念 ↔ MiniKV-Engine 机制" },
            columns: [{ en: "408 OS concept", zh: "408 操作系统考点" }, { en: "Engine component", zh: "引擎组件" }, { en: "What it buys", zh: "作用" }],
            rows: [
              { cells: [{ en: "Page frames", zh: "物理页框" }, "KVBlockPool", { en: "One-shot HBM pre-allocation, no runtime malloc churn", zh: "启动时一次性预分配显存，避免运行时分配抖动" }] },
              { cells: [{ en: "Page table", zh: "页表" }, "BlockTable", { en: "pos → (pos // B, pos % B); internal frag ≤ B − 1 slots", zh: "pos → (pos // B, pos % B)；内部碎片 ≤ B − 1 个槽位" }] },
              { cells: [{ en: "Page sharing + COW", zh: "页面共享 + 写时复制" }, "PrefixCache · ref_count", { en: "Shared system prompts computed once", zh: "共享 System Prompt 只算一次" }] },
              { cells: [{ en: "Page replacement", zh: "页面置换" }, "FIFO / LRU / LFU evictor", { en: "Evict only ref_count == 0 cached blocks", zh: "只驱逐 ref_count == 0 的缓存块" }] },
              { cells: [{ en: "Swapping / thrashing", zh: "对换 / 抖动" }, "Recompute / Swap preemption", { en: "Overload protection, LIFO victim selection", zh: "过载保护，LIFO 选择被抢占者" }] },
              { cells: [{ en: "Process states", zh: "进程状态" }, "WAITING · RUNNING · SWAPPED · FINISHED", { en: "Iteration-level scheduling", zh: "迭代级调度" }] },
            ],
          },
          {
            title: { en: "Exp 2 · Contiguous vs Paged KV (simulated, fixed KV budget)", zh: "实验 2 · 连续 vs 页式 KV（仿真，固定 KV 预算）" },
            columns: [{ en: "Config", zh: "配置" }, { en: "Internal frag.", zh: "内部碎片" }, { en: "External frag.", zh: "外部碎片" }, { en: "Throughput (tok/s)", zh: "吞吐 (tok/s)" }, { en: "Peak conc.", zh: "峰值并发" }, { en: "Gather (ms)", zh: "Gather (ms)" }],
            numericFrom: 1,
            rows: [
              { cells: ["Contiguous", "38.52%", "55.54%", "314.7", "13", "0.0"], tone: "bad" },
              { cells: ["Paged B=4", "0.63%", "0.00%", "433.9", "26", "3864.8"] },
              { cells: ["Paged B=16", "3.03%", "0.00%", "543.8", "25", "247.7"], tone: "best" },
              { cells: ["Paged B=64", "11.77%", "0.00%", "500.2", "22", "68.1"] },
            ],
            note: { en: "Small blocks minimise internal fragmentation but pay non-contiguous gather cost; B = 16 balances both.", zh: "小块内部碎片最低但非连续 Gather 开销大；B = 16 兼顾二者。" },
          },
          {
            title: { en: "Exp 1 / 3 / 4 · selected simulated results", zh: "实验 1 / 3 / 4 · 部分仿真结果" },
            columns: [{ en: "Setting", zh: "设置" }, { en: "Baseline", zh: "基线" }, { en: "Ours", zh: "改进" }, { en: "Metric", zh: "指标" }],
            numericFrom: 1,
            rows: [
              { cells: [{ en: "Exp 1 · 5 req/s", zh: "实验 1 · 5 req/s" }, "7239.8 (static)", "37.8 (continuous)", "TTFT P50 (ms)"] },
              { cells: [{ en: "Exp 1 · 20 req/s", zh: "实验 1 · 20 req/s" }, "200.0 (static)", "501.2 (continuous)", "tok/s"] },
              { cells: [{ en: "Exp 3 · shared prefix", zh: "实验 3 · 共享前缀" }, "0.00% (no prefix)", "50.84% (LFU)", { en: "Block hit rate", zh: "块命中率" }] },
              { cells: [{ en: "Exp 3 · shared prefix", zh: "实验 3 · 共享前缀" }, "41.61% (FIFO)", "49.67% (LFU)", { en: "Prefill saved", zh: "Prefill 节省" }] },
              { cells: [{ en: "Exp 4 · overload", zh: "实验 4 · 过载" }, "12,332 (recompute)", "0 (swap, 1,578 blocks)", { en: "Recomputed tokens", zh: "重算 Token" }] },
            ],
          },
        ],
        findings: [
          {
            title: { en: "Three-layer verification before touching a GPU", zh: "上 GPU 前的三层验证" },
            body: {
              en: "**L1** deterministic audits (block conservation `active + cached + free == total`, COW isolation, eviction order, no leak / deadlock under preemption) · **L2** Tiny-Qwen2 numeric equivalence: paged + prefix KV vs standard SDPA, max |Δlogits| < 1e-4 and identical greedy tokens · **L3** Roofline ablations Exp 1–4.",
              zh: "**L1** 确定性审计（物理块守恒 `active + cached + free == total`、COW 隔离、驱逐顺序、抢占下零泄漏零死锁）· **L2** Tiny-Qwen2 数值等价：页式 + 前缀 KV 对比标准 SDPA，max |Δlogits| < 1e-4 且贪心输出逐 Token 一致 · **L3** Roofline 仿真消融实验 1–4。",
            },
          },
          {
            title: { en: "Real-GPU plan", zh: "真机压测计划" },
            body: {
              en: "Colab L4 · Qwen2.5-3B-Instruct (KV 36 KB / token, 576 KB / block at B = 16), explicit 2–8 GB KV budget, est. 11–17 GB peak — to measure the sim-to-real gap.",
              zh: "Colab L4 · Qwen2.5-3B-Instruct（KV 36 KB / token，B = 16 时 576 KB / block），显式 2–8 GB KV 预算，预估峰值 11–17 GB——用于量化 Sim-to-Real 偏差。",
            },
          },
        ],
      },
      links: [{ type: "private", label: { en: "Code: Private Repo (Available upon Request)", zh: "Code：Private Repo（Available upon Request）" } }],
    },

    /* ================= P3 · VLM-Hallucination-Probe ================= */
    {
      id: "vlm-hallucination-probe",
      title: "VLM-Hallucination-Probe",
      subtitle: {
        en: "Inference-time visual-token compression on Qwen2.5-VL — the speed vs. hallucination-tax frontier",
        zh: "Qwen2.5-VL 推理期视觉 Token 压缩——加速与「视觉幻觉税」的帕累托前沿",
      },
      status: { kind: "progress", label: { en: "In Progress · Benchmarking on L4", zh: "进行中 · L4 真机评测" } },
      meta: "Qwen2.5-VL-3B-Instruct · FastV / ToMe / Uniform / Random · POPE + FineGrain-Probe · transformers 4.49+ / 5.x",
      badges: [
        { value: "4 + 1", label: { en: "Compressors: Uniform · Random · FastV · ToMe + Baseline", zh: "压缩策略：Uniform · Random · FastV · ToMe + 基线" }, tone: "navy" },
        { value: "13 + 5", label: { en: "Ablation configs (core + sensitivity)", zh: "消融组（核心 + 敏感性扩展）" }, tone: "navy" },
        { value: "r ∈ [0.10, 0.75]", label: { en: "Visual-token retention ratios", zh: "视觉 Token 保留率" }, tone: "teal" },
        { value: "70", label: { en: "Local CPU unit & regression tests", zh: "本地 CPU 单元与回归测试" }, tone: "teal" },
      ],
      summary: {
        en: "A testbed asking: when we prune or merge visual tokens to cut **TTFT and KV memory**, where does accuracy break — on **coarse object existence** (POPE) or on **fine-grained / counterfactual details**? Four methods from FastV, ToMe, POPE and lmms-eval are re-engineered for Qwen2.5-VL's dynamic resolution and 3D M-RoPE.",
        zh: "这个实验台回答：为降低 **TTFT 与 KV 显存**而剪枝 / 合并视觉 Token 时，准确率先在哪里崩塌——**粗粒度物体存在性**（POPE）还是**细粒度 / 反事实细节**？我们把 FastV、ToMe、POPE 与 lmms-eval 四个标杆方案重构适配到 Qwen2.5-VL 的动态分辨率与 3D M-RoPE 上。",
      },
      highlights: [
        {
          en: "**Synchronised 3D M-RoPE slicing.** Pruning keeps original `(T, H, W)` positions: `position_ids [3,B,L]` and precomputed `(cos, sin)` are sliced atomically on `dim = −2`, and decode positions are set to `last_pos + s`, fixing the HF `rope_deltas` drift after pruning.",
          zh: "**3D M-RoPE 同步切片。** 剪枝保留原始 `(T, H, W)` 坐标：`position_ids [3,B,L]` 与预计算 `(cos, sin)` 沿 `dim = −2` 原子切片，解码位置显式设为 `last_pos + s`，修复剪枝后 HF `rope_deltas` 位置倒退问题。",
        },
        {
          en: "**FastV without eager attention.** All 36 layers stay on SDPA; only at layer K−1 a light `Q_post · K_allᵀ` is computed with native `q_proj / k_proj` (keeping Qwen2.5 Q/K bias), enabling heterogeneous per-layer KV lengths during decode.",
          zh: "**无需 eager 的 FastV。** 全 36 层保持 SDPA，仅在 Layer K−1 用原生 `q_proj / k_proj`（保留 Qwen2.5 Q/K bias）计算轻量 `Q_post · K_allᵀ`，支持解码期层间异构 KV 长度。",
        },
        {
          en: "**Two complementary benchmarks.** POPE (random / popular / adversarial; F1, Yes-Ratio, unparseable rate) + FineGrain-Probe: counting, micro-OCR, spatial-quadrant binding and **paired counterfactual occlusion (CF-Acc)** that exposes background-prior guessing.",
          zh: "**双维度互补基准。** POPE（random / popular / adversarial；F1、Yes-Ratio、不可解析率）+ FineGrain-Probe：小目标计数、微缩 OCR、象限空间绑定与**成对反事实遮挡（CF-Acc）**，揭穿靠背景先验蒙对的伪高分。",
        },
      ],
      figures: [
        { src: "assets/figures/vlm-architecture.svg", tab: { en: "Architecture", zh: "系统架构" }, tag: { en: "System diagram", zh: "架构图" }, kind: "diagram",
          caption: { en: "Pipeline: protected text segments, three compression branches (layer-0 compression, layer-K FastV, baseline), synchronised slicing, explicit decode, and the dual-benchmark + profiler evaluation stack.", zh: "流水线：受保护的文本段、三条压缩分支（Layer-0 压缩、Layer-K FastV、基线）、同步切片、显式解码，以及双基准 + 性能剖析评测层。" } },
        // ↓ L4 真机跑完后：填 src（例如 assets/figures/vlm-pareto.webp）、删掉 pending
        { src: "", pending: true, tab: { en: "Pareto", zh: "帕累托" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "TTFT / KV savings vs. POPE F1 and FineGrain accuracy across retention ratios — benchmarking on L4.", zh: "不同保留率下 TTFT / KV 节省 vs POPE F1 与 FineGrain 准确率——L4 评测中。" } },
        { src: "", pending: true, tab: { en: "Coarse vs Fine", zh: "粗细粒度" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "Coarse (POPE) vs. fine-grained (4 probes) degradation gap — benchmarking on L4.", zh: "粗粒度（POPE）vs 细粒度（4 类探针）退化剪刀差——L4 评测中。" } },
        { src: "", pending: true, tab: { en: "Yes-Ratio", zh: "Yes 偏置" }, tag: { en: "Real GPU · L4", zh: "真机 · L4" }, kind: "real",
          caption: { en: "POPE split-wise drop and Yes-Ratio bias drift — benchmarking on L4.", zh: "POPE 三难度掉分与 Yes-Ratio 幻觉偏置漂移——L4 评测中。" } },
      ],
      details: {
        tables: [
          {
            title: { en: "What we borrowed vs. what we re-engineered", zh: "借鉴什么 vs 我们的重构" },
            columns: [{ en: "Reference", zh: "标杆" }, { en: "Borrowed", zh: "借鉴" }, { en: "Re-engineered for Qwen2.5-VL", zh: "面向 Qwen2.5-VL 的重构" }],
            rows: [
              { cells: ["FastV (ECCV'24)", { en: "Layer-K text→vision attention top-k, order-preserving", zh: "第 K 层文本→视觉注意力 Top-k，保序" }, { en: "Dynamic vision span (token 151655), 3D M-RoPE slicing, SDPA + heterogeneous KV", zh: "动态定位视觉段（token 151655）、3D M-RoPE 切片、SDPA + 异构 KV" }] },
              { cells: ["ToMe (ICLR'23)", { en: "Bipartite soft matching + size-weighted merge", zh: "二分软匹配 + 尺寸加权合并" }, { en: "Multi-round merging down to r = 0.10, re-sorted to raster order", zh: "多轮合并直达 r = 0.10，按扫描序重排" }] },
              { cells: ["POPE (EMNLP'23)", { en: "3 negative-sampling splits; F1 / Yes-Ratio", zh: "三档负采样；F1 / Yes-Ratio" }, { en: "Word-boundary parser; removes silent `else: 'yes'`; tracks unparseable rate", zh: "词边界解析；去除静默 `else: 'yes'`；统计不可解析率" }] },
              { cells: ["lmms-eval", { en: "Adapter → Task → Parser → Aggregator", zh: "Adapter → Task → Parser → Aggregator" }, { en: "Per-sample JSONL flush for crash-safe resume & offline re-scoring", zh: "逐样本 JSONL 落盘，崩溃续跑与离线重判分" }] },
            ],
          },
          {
            title: { en: "Ablation matrix & L4 budget", zh: "消融矩阵与 L4 预算" },
            columns: [{ en: "Item", zh: "项目" }, { en: "Specification", zh: "规格" }],
            rows: [
              { cells: [{ en: "Core (13)", zh: "核心（13 组）" }, "baseline (r = 1.0) + {uniform_stride, fastv (K=2), tome_merge} × r ∈ {0.75, 0.50, 0.25, 0.10}"] },
              { cells: [{ en: "Sensitivity (+5)", zh: "敏感性（+5 组）" }, "random × r ∈ {0.50, 0.25, 0.10} · fastv K ∈ {4, 8} @ r = 0.25"] },
              { cells: [{ en: "Resolution profile", zh: "分辨率剖析" }, "448² (256 tok) · 672² (576 tok) · 1120² (1600 tok) — ViT / TTFT / TPOT / peak VRAM"] },
              { cells: [{ en: "Full run", zh: "正式评测" }, "450 POPE + 200 FineGrain · bf16 · est. peak 10–12 GB · ~30–40 min on L4"] },
            ],
          },
        ],
        findings: [
          {
            title: { en: "Status", zh: "当前进度" },
            body: {
              en: "Engine, pruners, benchmarks, evaluator and reporting are implemented and pass 70 local CPU tests on a tiny Qwen2.5-VL-style model with real 3D M-RoPE. Real-model results on Colab L4 will populate the figure slots above.",
              zh: "引擎、压缩策略、基准、判分器与报表已实现，并在含真实 3D M-RoPE 的微型 Qwen2.5-VL 上通过 70 项本地 CPU 测试；Colab L4 真机结果将填入上方图表位。",
            },
          },
        ],
      },
      links: [{ type: "private", label: { en: "Code: Private Repo (Available upon Request)", zh: "Code：Private Repo（Available upon Request）" } }],
    },
  ],

  /* ──────────────────── TECHNICAL STACK MATRIX ──────────────────── */
  stack: [
    { group: { en: "LLM Training & Alignment", zh: "大模型训练与对齐" }, items: ["PyTorch", "HF Transformers", "TRL 1.x (SFT · DPO · GRPO)", "PEFT / LoRA", "QLoRA · bitsandbytes NF4", "HF Datasets"] },
    { group: { en: "Inference Systems", zh: "推理系统" }, items: ["Paged KV · BlockTable", "Continuous Batching", "Prefix Caching + COW", "Swap / Recompute Preemption", "Roofline Modeling", "CUDA Memory Profiling"] },
    { group: { en: "Multimodal", zh: "多模态" }, items: ["Qwen2.5-VL", "3D M-RoPE", "FastV", "ToMe", "POPE", "SDPA · KV Cache"] },
    { group: { en: "Engineering Practice", zh: "工程实践" }, items: ["Python", "pytest (invariant & regression)", "Colab T4 / L4 / A100", "Git / GitHub", "Matplotlib", "YAML configs"] },
    {
      group: { en: "408 Systems Foundations", zh: "408 计算机基础" },
      items: [
        { en: "Data Structures", zh: "数据结构" },
        { en: "Computer Organization", zh: "计算机组成原理" },
        { en: "Operating Systems", zh: "操作系统" },
        { en: "Computer Networks", zh: "计算机网络" },
      ],
      note: { en: "Paging · COW · page replacement · scheduling → MiniKV-Engine", zh: "分页 · 写时复制 · 页面置换 · 调度 → MiniKV-Engine" },
    },
  ],
};
