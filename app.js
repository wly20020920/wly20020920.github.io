(function () {
  'use strict';

  const TRANSLATIONS = {
    "en": {
      "brandName": "Liyang Wan",
      "navProjects": "Projects",
      "navSkills": "Stack & Skills",
      "navBackground": "Background",
      "heroBadge": "B.Sc. Applied Mathematics · AI Tooling & Full-Stack Systems",
      "heroTitle": "Liyang Wan — Building AI Pipelines, Cloud Rendering Tools & Quantitative Simulators",
      "heroSubtitle": "Software developer & applied mathematics graduate based in Hangzhou. I build cross-cloud GPU orchestration relays, MCP developer tooling, deterministic Three.js & Blender Python rendering pipelines, and domain-specific full-stack web simulators.",
      "ctaWebgl": "Launch Live WebGL Shader Demo →",
      "ctaStudio": "Explore 3D Asset Studio →",
      "ctaEmail": "Contact via Email",
      "metric1": "Shots & frames verified via Rec.709 QA",
      "metric2": "Deterministic Headless WebGL2 pipeline",
      "metric3": "Deduplicated records in SQLite engine",
      "metric4": "Real-time LiteLLM budget circuit breaker",
      "projectsKicker": "SELECTED ENGINEERING WORK",
      "projectsTitle": "Projects & Technical Systems",
      "trackAi": "AI & Systems",
      "trackPower": "Power Markets",
      "trackGame": "Game Systems",
      "hintAi": "Showing AI tooling, cloud GPU orchestration, deterministic WebGL2 rendering, and full-stack software systems first.",
      "hintPower": "Prioritizing electricity market clearing software, time-series wavelet modeling, and automation infrastructure.",
      "hintGame": "Prioritizing numerical game economy verification, 68-shot 3D storyboard production, and interactive systems.",
      "badgeLiveDemo": "Interactive Demo",
      "badgeLive3d": "Interactive 3D Studio",
      "badgeSelfHosted": "Self-Hosted Service",
      "pInfraTitle": "Cross-Cloud GPU Dispatch Relay, Custom MCP Scheduler & LiteLLM Budget Guard",
      "pInfraSummary": "End-to-end orchestration stack decoupling lightweight local machines from cloud GPU compute. Pairs a custom Model Context Protocol (MCP) dispatcher, a FastAPI relay queue over SSH reverse tunnels, automated Google Drive persistence, and a local LiteLLM gateway with real-time hard-budget protection.",
      "pInfraPt1": "Built FastAPI queue relay + custom MCP server (colab-motion-studio) to schedule cloud GPU renders and enforce try...finally runtime release immediately after artifact flush to prevent idle compute burn.",
      "pInfraPt2": "Deployed local LiteLLM proxy with custom callback middleware to normalize cross-client reasoning parameters and enforce real-time token accounting with a hard $240 circuit breaker.",
      "pWebglTitle": "Quantum Singularity — Deterministic Three.js + Headless Chromium Offline Renderer",
      "pWebglSummary": "Frame-accurate cloud WebGL2 rendering workflow that eliminates frame drops on low-spec hardware. Exposes a deterministic frame-stepping API (window.renderFrame) driven by headless Playwright Chromium (EGL acceleration) streaming directly into an FFmpeg memory pipe for 1080p@60fps output.",
      "pWebglPt1": "Custom GLSL displacement & Fresnel energy-core shaders, chromatic aberration + film grain post-processing pass, and 2,400 GPU-instanced orbital shards seeded with a deterministic Mulberry32 PRNG.",
      "pWebglPt2": "Identical frame output across machines: supports interactive browser timeline scrubbing (0–599 frames) as well as zero-UI headless batch rendering (?headless=1).",
      "btnRunWebgl": "Open Live Interactive Scene →",
      "noteWebgl": "Runs directly in browser with frame scrubber",
      "pMvTitle": "3D Music Video \"Pelican - Axel F\" — Procedural Blender bpy Rigging, Cloud Ray-Tracing & Automated Flicker QA",
      "pMvSummary": "Full production pipeline mapping 68 shots (4,293 frames, 171.72s at 1080p@25fps) to musical beat cues. Combines generative 3D meshes (Hunyuan3D-2 / TRELLIS), procedural Blender Python (bpy) IK rigging & urban highway scenes, cloud Cycles+OptiX incremental rendering, and automated frame-level quality gates.",
      "zoomHint": "Click to zoom",
      "pMvPt1": "Authored Blender bpy scripts for character IK rigging (including physical upper/lower beak separation for lip-sync), procedural glass-curtain skyscrapers, hoverbike thrusters, and volumetric smoke/explosions.",
      "pMvPt2": "Engineered pure-CPU QA scripts computing Rec.709 mean luminance across all 4,293 frames to catch intra-shot flicker spikes and verify -0.93 dBFS zero-clipping audio before final FFmpeg muxing.",
      "btnOpen3dStudio": "Launch 3D Asset Studio →",
      "btnOpenLiveWorkbench": "Live Full Workbench (mc) ↗",
      "note3dStudio": "360° PBR orbit, wireframe, explode view & shot presets",
      "pPowerTitle": "Electricity Market Clearing Engine & Level-4 Power Trader Simulation Workbench",
      "pPowerSummary": "Zero-dependency Python + SQLite full-stack simulation platform built and deployed to production Linux (Nginx + systemd) in 7 days. Implements core Chinese electricity market clearing algorithms, settlement deviation auditing, and an adapted Spring Boot + Redis + Vue 3 ETS trading sandbox.",
      "pPowerPt1": "Implemented interactive clearing calculators for retail performance bonds, bilateral time-of-use decomposition, centralized uniform marginal clearing price (MCP) & high-low matching, monthly rolling matching, and 24-point day-ahead spot settlement.",
      "pPowerPt2": "Cleaned and deduplicated 1,163 structured domain records into SQLite; localized open-source ETS simulator with ±20% coal-benchmark price caps, ±2% deviation redlines, and fixed 24-hour energy conservation rounding drift.",
      "btnOpenPower": "Open Live Sandbox Terminal ↗",
      "notePower": "Guest profile code: f (independent test workspace)",
      "pGameTitle": "\"Life Cards\" — Numerical Economy Architecture, Monte Carlo Verification & Unity/HTML5 Prototype",
      "pGameSummary": "Original life-simulation deckbuilder built around a hard 40-year (480-month) lifespan resource budget (ages 22–62). Combines deterministic state-machine rules, formal mathematical economy balancing in Python, an HTML5 playable browser loop, and a three-layer Unity 2022.3 LTS (C#) architecture skeleton.",
      "pGamePt1": "Designed 8-attribute three-way multiplicative scaling, 46+25 R1–R6 cards, 32 mutually exclusive modifiers, 60% floor-price market haggling, and 6 heirloom archetypes priced directly in remaining months of life.",
      "pGamePt2": "Wrote Python verification scripts (validate_cards.py) for closed-form drop-rate checks, 5th-slot R4 pity guarantees, and full 480-month economy baseline simulations.",
      "skillsKicker": "CAPABILITIES & TOOLING",
      "skillsTitle": "Technical Stack & Background",
      "cardStackTitle": "Core Engineering Stack",
      "sg1": "AI Engineering & Cloud Automation",
      "sg2": "3D Graphics, WebGL & Media Pipelines",
      "sg3": "Web, Data & Numerical Modeling",
      "cardExpTitle": "Education & Experience",
      "expEduRole": "Liaoning Technical University — B.Sc. Mathematics & Applied Mathematics",
      "expEduDesc": "Coursework in Mathematical Analysis, Linear Algebra, Probability & Statistics, Data Structures, Database Principles, Machine Learning Practicum, Data Mining, and Python Scientific Computing.",
      "expNeusoftRole": "Neusoft Corporation (Shenyang) — Front-End Development Intern",
      "expNeusoftDesc": "Built mobile UI layouts and integrated interactive front-end components for a healthcare mini-program using HTML5, Vue, and uni-app.",
      "expCertRole": "Credentials & Domain Practice",
      "expCertDesc": "Certified Level-4 Electricity Trader (Intermediate Technician); hands-on experience in continuous order-book risk management and electricity market settlement rules.",
      "thesisSummary": "Academic Foundation · B.Sc. Thesis: Stock Market Prediction Based on Wavelet Neural Network",
      "thesisToggle": "Expand / Collapse",
      "thesisDesc": "Undergraduate thesis at Liaoning Technical University (Mathematics & Applied Mathematics). Addressed high-frequency noise and non-stationarity in financial time series by applying multi-scale wavelet decomposition and soft-threshold denoising prior to nonlinear neural network sequence forecasting, improving signal stability over raw-series baselines.",
      "footerCopy": "© 2026 Liyang Wan (万里洋). Built with vanilla HTML, CSS, JavaScript & Three.js."
    },
    "zh": {
      "brandName": "万里洋 · Liyang Wan",
      "navProjects": "工程项目",
      "navSkills": "技术栈",
      "navBackground": "教育与经历",
      "heroBadge": "应用数学理学学士 · AI 工程管线与全栈系统开发",
      "heroTitle": "万里洋 — 构建 AI 工程管线、云端渲染基础设施与行业仿真系统",
      "heroSubtitle": "现居杭州，数学与应用数学本科毕业。专注于跨端云 GPU 算力调度中继、MCP 开发者工具链、Three.js / Blender Python 确定性渲染管线，以及 Python + Web 全栈仿真与数值建模系统。",
      "ctaWebgl": "在线运行 WebGL 着色器场景 →",
      "ctaStudio": "进入 3D 资产交互展厅 →",
      "ctaEmail": "邮件联系",
      "metric1": "逐帧 Rec.709 亮度质检闭环镜头/帧数",
      "metric2": "无头 Playwright + FFmpeg 离线渲染规格",
      "metric3": "零外部依赖 SQLite 引擎清洗题库记录",
      "metric4": "本地 LiteLLM 代理硬性预算实时熔断",
      "projectsKicker": "核心工程与作品集",
      "projectsTitle": "项目实践与技术系统",
      "trackAi": "AI 工程与系统",
      "trackPower": "电力交易与数据",
      "trackGame": "游戏系统与数值",
      "hintAi": "当前视角：AI 应用与软件工程 —— 优先展示算力调度中继、WebGL 云渲染、3D 自动质检管线与全栈原型交付。",
      "hintPower": "当前视角：电力交易与数据分析 —— 优先展示电力出清仿真工作台、小波神经网络时序论文与自动化基建。",
      "hintGame": "当前视角：游戏系统与数值策划 —— 优先展示《人生卡牌》数值架构与概率验算、68 镜分镜成片与交互系统。",
      "badgeLiveDemo": "浏览器在线体验",
      "badgeLive3d": "3D 交互审查台",
      "badgeSelfHosted": "自有服务器在线运行",
      "pInfraTitle": "跨端云 GPU 算力调度中继、自定义 MCP 调度器与本地 LiteLLM 预算守卫基建",
      "pInfraSummary": "针对本地显存受限场景打造的“本地 MCP 控制 + 海外 Linux 中继队列 + 云端 GPU 执行 + Google Drive 落盘后强制释放算力”全链路工作流，同时部署本地 LiteLLM 代理网关统一适配多端 AI 编程客户端并实现硬性预算熔断。",
      "pInfraPt1": "配置 SSH ProxyJump 反向隧道与 FastAPI 任务队列中继，配合自定义 MCP 调度器（colab-motion-studio）自动分发云端渲染与合成任务，在 try...finally 中强制释放云端运行时防止算力空转。",
      "pInfraPt2": "编写 LiteLLM 自定义回调中间件清洗多端推理参数差异，实现 $240 硬性预算实时记账与超额熔断保护。",
      "pWebglTitle": "《Quantum Singularity》— Three.js + 无头 Chromium 云端确定性离线渲染管线",
      "pWebglSummary": "解决低配电脑实时录屏掉帧问题的 WebGL2 云端离线渲染架构。通过暴露逐帧确定性时间步进接口（window.renderFrame），由无头 Playwright Chromium（EGL 硬件加速）直连 FFmpeg 内存管道稳定输出 1080p@60fps 粒子动画。",
      "pWebglPt1": "手写 GLSL 波动位移与菲涅尔能量核着色器、色差与胶片颗粒后处理通道，并使用 Mulberry32 确定性伪随机数驱动 2,400 个 GPU 实例化轨道晶粒。",
      "pWebglPt2": "跨设备像素级一致：既支持浏览器直接拖动 0–599 帧时间轴实时预览，也支持 ?headless=1 无界面逐帧批渲染。",
      "btnRunWebgl": "在线运行交互着色器场景 →",
      "noteWebgl": "内置帧级时间轴滑块，直接在浏览器内运行",
      "pMvTitle": "3D 音乐 MV《Pelican - Axel F》— Blender bpy 程序化绑定、云端光追与逐帧亮度自动质检管线",
      "pMvSummary": "拆解全片 68 个镜头（4,293 帧、171.72 秒、1080p@25fps）与音乐节拍映射表；结合开源 3D 生成模型（Hunyuan3D-2 / TRELLIS）、Blender Python（bpy）程序化骨骼绑定与城市场景、云端 Cycles+OptiX 断点续渲及纯 CPU 逐帧质检门禁实现交付闭环。",
      "zoomHint": "点击查看大图",
      "pMvPt1": "编写 Blender bpy 脚本完成角色骨骼 IK 绑定（含上下喙物理切分实现张合对口型）、程序化玻璃幕墙城市高架、推进器特效与体积烟雾/爆炸构建。",
      "pMvPt2": "开发纯 CPU 质检脚本逐帧计算全部 4,293 帧 Rec.709 均值亮度曲线，定位镜头内帧间亮度突变尖峰排查闪烁，配合 -0.93 dBFS 音频峰值零削波校验完成多轮自动验收。",
      "btnOpen3dStudio": "打开 3D 资产交互展厅 →",
      "btnOpenLiveWorkbench": "打开全量实时工作台 (mc) ↗",
      "note3dStudio": "支持 360° 自由旋转、线框叠加、爆炸拆解与镜头特写预设",
      "pPowerTitle": "四级电力交易员全栈实操仿真与市场出清验算系统",
      "pPowerSummary": "约 7 天从零构建并部署至 Linux 服务器（Nginx + systemd）的零外部依赖 Python + SQLite 全栈系统。覆盖电力市场中长期/现货核心出清与结算验算，并完成开源 ETS 交易模拟器（Spring Boot + Redis + Vue 3）考纲本地化改造。",
      "pPowerPt1": "实现售电准入与履约保函验算、中长期双边协商分时分解、集中竞价统一边际出清（MCP）/ 高低匹配、月内滚动撮合、日前现货 24 点出清及偏差考核六步结算交互沙盘。",
      "pPowerPt2": "清洗去重 1,163 道结构化理论题库入库 SQLite；在 ETS 模拟盘中校准燃煤基准价 ±20% 限价与月度 ±2% 免考核红线，修复日前现货 24 点电量分摊尾差不守恒缺陷。",
      "btnOpenPower": "打开线上仿真系统 ↗",
      "notePower": "访客体验代号：f（独立存档体验空间）",
      "pGameTitle": "独立游戏《人生卡牌》— 系统/数值架构、Python 概率闭合验算与 Unity/HTML5 原型",
      "pGameSummary": "以都市打工人 22 至 62 岁固定 40 年（480 个月）硬寿命预算为核心约束的卡牌模拟系统。完成 v1.0 数值策划案与 Python 全周期基线模拟验算，并落地免后端 HTML5 可玩循环与 Unity 2022.3 LTS（C#）数据/逻辑/表现三层工程骨架。",
      "pGamePt1": "设计 8 属性三路乘法派生体系、46+25 张 R1–R6 卡池、32 条互斥词条、60% 底价集市议价机制，以及 6 件“以剩余月份寿命直接标价”的传家宝流派。",
      "pGamePt2": "编写 Python 校验脚本（validate_cards.py）对抽卡概率分布、第 5 槽 R4 保底机制及 480 个月成长经济曲线进行闭合模拟验算。",
      "skillsKicker": "工程能力与履历",
      "skillsTitle": "技术栈与背景",
      "cardStackTitle": "核心技术栈",
      "sg1": "AI 工程与云端自动化",
      "sg2": "3D 图形、WebGL 与音视频管线",
      "sg3": "Web 全栈、数据与数值建模",
      "cardExpTitle": "教育与实践经历",
      "expEduRole": "辽宁工程技术大学 — 数学与应用数学 · 理学学士（本科）",
      "expEduDesc": "主修数学分析、高等代数、概率论、数据结构、数据库原理、机器学习集中实战、数据挖掘与 Python 科学计算。",
      "expNeusoftRole": "沈阳东软集团 — 前端开发实习生（HTML5 / Vue）",
      "expNeusoftDesc": "使用 HTML5、Vue 与 uni-app 参与医疗类小程序前端页面开发，完成基础页面结构搭建与交互功能联调。",
      "expCertRole": "职业资格与领域实践",
      "expCertDesc": "持有四级电力交易员（中级工）职业技能等级证书；具备连续竞价盘口风控纪律与电力市场结算规则实战经验。",
      "thesisSummary": "学术与数学基础 · 本科毕业论文《基于小波神经网络的股市预测》",
      "thesisToggle": "展开 / 收起",
      "thesisDesc": "辽宁工程技术大学数学与应用数学本科毕业论文。针对金融时间序列高噪声与非平稳特性，先采用小波变换进行多尺度分解与软阈值去噪预处理，再结合神经网络建立非线性序列预测模型，有效提升预测稳定性。",
      "footerCopy": "© 2026 万里洋 (Liyang Wan). 基于原生 HTML / CSS / JavaScript 与 Three.js 构建。"
    }
  };

  const BASE_TRACK_ORDER = {
    ai: { before: ['infra'], after: ['webgl', 'mv', 'power', 'game'] },
    power: { before: ['power', 'infra'], after: ['webgl', 'mv', 'game'] },
    game: { before: ['game'], after: ['mv', 'power', 'webgl', 'infra'] }
  };

  const TRACK_FEATURED = {
    ai: 'infra',
    power: 'power',
    game: 'game'
  };

  const CATALOG_URL = './demos/model-studio/catalog.json';
  let catalogProjects = [];
  let catalog3dKeys = [];

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildTrackOrder(track) {
    const spec = BASE_TRACK_ORDER[track] || BASE_TRACK_ORDER.ai;
    return [...spec.before, ...catalog3dKeys, ...spec.after];
  }

  function renderDynamicCard(proj, lang) {
    const hp = proj.homepage || {};
    const cardKey = hp.cardKey || proj.id;
    const dict = TRANSLATIONS[lang];
    const article = document.createElement('article');
    article.className = 'project-card';
    article.setAttribute('data-project', cardKey);
    article.setAttribute('data-dynamic-3d', '1');

    // Badges (fallback to auto-derived metadata for future minimal catalog entries)
    let badgesHtml = '';
    if (Array.isArray(hp.badges) && hp.badges.length > 0) {
      badgesHtml = hp.badges
        .map((b) => {
          const text = lang === 'zh' ? (b.zh || b.en || '') : (b.en || b.zh || '');
          const roleAttr = b.role ? ` data-role="${escapeHtml(b.role)}"` : '';
          return `<span class="${escapeHtml(b.className || 'badge')}"${roleAttr}>${escapeHtml(text)}</span>`;
        })
        .join('');
    } else {
      const mCount = Array.isArray(proj.models) ? proj.models.length : 0;
      const totalMb = (proj.models || []).reduce((acc, m) => acc + (m.size_bytes || 0), 0) / 1e6;
      badgesHtml =
        `<span class="badge" data-role="rank-badge">Interactive 3D Asset</span>` +
        `<span class="badge badge-live">${escapeHtml(dict.badgeLive3d || 'Interactive 3D Studio')}</span>` +
        `<span class="badge">${mCount} GLB · ${totalMb.toFixed(2)} MB</span>`;
    }

    const latestDate =
      hp.date ||
      ((proj.models && proj.models[0] && proj.models[0].updated) || '').slice(0, 7).replace('-', '.');

    const title = (hp.title && (hp.title[lang] || hp.title.en || hp.title.zh)) || proj.title || proj.id;
    const firstDesc = (proj.models && proj.models[0] && proj.models[0].description) || '';
    const summary = (hp.summary && (hp.summary[lang] || hp.summary.en || hp.summary.zh)) || firstDesc;

    let galleryHtml = '';
    if (Array.isArray(hp.gallery) && hp.gallery.length > 0) {
      const zoomText = dict.zoomHint || (lang === 'zh' ? '点击放大' : 'Click to zoom');
      galleryHtml =
        '<div class="gallery-grid">' +
        hp.gallery
          .map((g) => {
            const cap = lang === 'zh' ? (g.captionZh || g.captionEn || '') : (g.captionEn || g.captionZh || '');
            return (
              `<figure class="gallery-item" data-lightbox="${escapeHtml(g.lightbox || g.src)}" data-caption="${escapeHtml(g.lightboxCaption || cap)}">` +
              `<img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.alt || cap)}" loading="lazy" />` +
              `<figcaption class="gallery-caption"><span>${escapeHtml(cap)}</span><span>${escapeHtml(zoomText)}</span></figcaption>` +
              `</figure>`
            );
          })
          .join('') +
        '</div>';
    }

    let pointsHtml = '';
    if (Array.isArray(hp.points) && hp.points.length > 0) {
      pointsHtml =
        '<ul class="project-points">' +
        hp.points
          .map((pt) => `<li>${escapeHtml(pt[lang] || pt.en || pt.zh || '')}</li>`)
          .join('') +
        '</ul>';
    }

    let tagsHtml = '';
    if (Array.isArray(hp.techTags) && hp.techTags.length > 0) {
      tagsHtml =
        '<div class="tech-tags">' +
        hp.techTags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('') +
        '</div>';
    }

    const studioHref = hp.studioHref || `./demos/model-studio/?project=${encodeURIComponent(proj.id)}`;
    const btnStudio =
      (hp.btnStudio && (hp.btnStudio[lang] || hp.btnStudio.en || hp.btnStudio.zh)) ||
      (lang === 'zh' ? '在 3D 展厅查看 →' : 'Inspect in 3D Studio →');
    const liveHref =
      hp.liveWorkbenchUrl || `http://wanliyanghecloud.dpdns.org:8095/?project=${encodeURIComponent(proj.id)}`;
    const liveLabel = dict.btnOpenLiveWorkbench || (lang === 'zh' ? '全量实时工作台 (mc) ↗' : 'Live Full Workbench (mc) ↗');
    const noteStudio = (hp.noteStudio && (hp.noteStudio[lang] || hp.noteStudio.en || hp.noteStudio.zh)) || '';

    article.innerHTML =
      `<div class="project-top"><div class="project-badges">${badgesHtml}</div>` +
      `<span class="project-date">${escapeHtml(latestDate)}</span></div>` +
      `<h3 class="project-title">${escapeHtml(title)}</h3>` +
      `<p class="project-summary">${escapeHtml(summary)}</p>` +
      galleryHtml +
      pointsHtml +
      tagsHtml +
      `<div class="project-actions">` +
      `<a class="btn btn-primary btn-sm" href="${escapeHtml(studioHref)}">${escapeHtml(btnStudio)}</a>` +
      `<a class="btn btn-secondary btn-sm" href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(liveLabel)}</a>` +
      (noteStudio ? `<span class="inline-note">${escapeHtml(noteStudio)}</span>` : '') +
      `</div>`;

    return article;
  }

  function mountDynamic3dCards(lang) {
    projectsList.querySelectorAll('[data-dynamic-3d="1"]').forEach((el) => el.remove());
    catalog3dKeys = [];
    catalogProjects.forEach((proj) => {
      if (proj.homepage && proj.homepage.omitAutoCard) return;
      const card = renderDynamicCard(proj, lang);
      catalog3dKeys.push(card.getAttribute('data-project'));
      projectsList.appendChild(card);
    });
  }

  async function loadCatalogAndMount() {
    try {
      const resp = await fetch(CATALOG_URL, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      catalogProjects = Array.isArray(data.projects) ? data.projects : [];
      mountDynamic3dCards(currentLang);
      applyTrack(currentTrack, false);
    } catch (err) {
      console.warn('[portfolio] Failed to load catalog.json:', err);
      const notice = document.getElementById('catalog-fallback-note');
      if (!notice && projectsList) {
        const div = document.createElement('p');
        div.id = 'catalog-fallback-note';
        div.className = 'inline-note';
        div.innerHTML =
          currentLang === 'zh'
            ? '3D 展厅清单需通过 HTTP 访问加载，请点击 <a href="./demos/model-studio/">3D Asset Studio</a> 查看全部模型。'
            : '3D showcase cards load from catalog.json over HTTP; open <a href="./demos/model-studio/">3D Asset Studio</a> directly to inspect models.';
        projectsList.appendChild(div);
      }
    }
  }

  const params = new URLSearchParams(window.location.search);

  function detectInitialLang() {
    const q = params.get('lang');
    if (q === 'en' || q === 'zh') return q;
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'zh') return saved;
    const navLang = (navigator.language || 'en').toLowerCase();
    return navLang.startsWith('zh') ? 'zh' : 'en';
  }

  function detectInitialTrack() {
    const q = params.get('track');
    return BASE_TRACK_ORDER[q] ? q : 'ai';
  }

  let currentLang = detectInitialLang();
  let currentTrack = detectInitialTrack();

  const langBtn = document.getElementById('lang-toggle');
  const trackBtns = Array.from(document.querySelectorAll('.track-btn'));
  const projectsList = document.getElementById('projects-list');
  const trackHint = document.getElementById('track-hint');
  const thesisCard = document.getElementById('thesis-card');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = TRANSLATIONS[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (catalogProjects.length > 0) {
      mountDynamic3dCards(lang);
    }

    langBtn.textContent = lang === 'zh' ? 'Switch to EN' : '切换中文';
    updateTrackHint();
    window.localStorage.setItem('portfolio_lang', lang);
  }

  function updateTrackHint() {
    const dict = TRANSLATIONS[currentLang];
    const hintKey =
      currentTrack === 'power' ? 'hintPower' : currentTrack === 'game' ? 'hintGame' : 'hintAi';
    trackHint.textContent = dict[hintKey];
  }

  function applyTrack(track, updateUrl) {
    currentTrack = BASE_TRACK_ORDER[track] ? track : 'ai';
    const order = buildTrackOrder(currentTrack);
    const featuredKey = TRACK_FEATURED[currentTrack];

    const cardsByKey = {};
    Array.from(projectsList.children).forEach((card) => {
      const key = card.getAttribute('data-project');
      if (key) cardsByKey[key] = card;
    });

    order.forEach((key) => {
      const card = cardsByKey[key];
      if (!card) return;
      const isFeatured = key === featuredKey;
      card.classList.toggle('featured', isFeatured);
      const badge = card.querySelector('[data-role="rank-badge"]');
      if (badge) {
        badge.classList.toggle('badge-featured', isFeatured);
      }
      projectsList.appendChild(card);
    });

    trackBtns.forEach((btn) => {
      const active = btn.getAttribute('data-track') === currentTrack;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (thesisCard) {
      thesisCard.open = currentTrack === 'power';
    }

    updateTrackHint();

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('track', currentTrack);
      window.history.replaceState({}, '', url.toString());
    }
  }

  langBtn.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'zh' : 'en';
    applyLanguage(next);
    applyTrack(currentTrack, false);
    if (window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  });

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTrack(btn.getAttribute('data-track'), true);
    });
  });

  // Lightbox viewer for contact sheets (event delegation covers dynamic catalog.json cards)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Preview';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  document.addEventListener('click', (e) => {
    const item = e.target && e.target.closest ? e.target.closest('[data-lightbox]') : null;
    if (item) {
      openLightbox(item.getAttribute('data-lightbox'), item.getAttribute('data-caption'));
    }
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // Initialize
  applyLanguage(currentLang);
  applyTrack(currentTrack, false);
  loadCatalogAndMount();
})();
