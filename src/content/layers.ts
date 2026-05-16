export type LangText = { en: string; zh: string };

export type Layer = {
  id: string;
  index: string;
  name: string;
  han: string;
  english: LangText;
  tagline: LangText;
  body: LangText;
  themes: { en: string; zh: string }[];
  visuals: LangText[];
  insight: LangText;
  artifact: LangText;
  accent: string;
  glyph: "graph" | "matrix" | "tree" | "compass" | "pipeline" | "grid" | "network";
};

export const layers: Layer[] = [
  {
    id: "learning",
    index: "01",
    name: "DeepLearning",
    han: "深度学习",
    english: { en: "Learning", zh: "学习" },
    tagline: {
      en: "Acquire knowledge and build foundational cognitive structures.",
      zh: "汲取知识，奠定认知之基。",
    },
    body: {
      en: "Reading. Memory. Pattern recognition. Knowledge compression. Abstraction. Neural learning. Education systems. AI training paradigms. The first capability is the ability to absorb the world and fold it into structure.",
      zh: "读书、记忆、模式识别、知识压缩、抽象、神经学习、教育体系、AI 训练范式。第一种能力，是将世界纳入心智并折叠为结构。",
    },
    themes: [
      { en: "Reading", zh: "阅读" },
      { en: "Memory", zh: "记忆" },
      { en: "Pattern recognition", zh: "模式识别" },
      { en: "Knowledge compression", zh: "知识压缩" },
      { en: "Abstraction", zh: "抽象" },
      { en: "Neural learning", zh: "神经学习" },
      { en: "Education systems", zh: "教育体系" },
      { en: "AI training paradigms", zh: "AI 训练范式" },
    ],
    visuals: [
      { en: "Infinite libraries", zh: "无尽的藏书阁" },
      { en: "Flowing data streams", zh: "数据洪流" },
      { en: "Neural synapses", zh: "神经突触" },
      { en: "Ancient books becoming vectors", zh: "古籍化为向量" },
    ],
    insight: {
      en: "Learning is the compression of reality into transferable structures.",
      zh: "学习，是将现实压缩为可传递的结构。",
    },
    artifact: {
      en: "Knowledge graph · memory architecture · the symmetry between human study and model training.",
      zh: "知识图谱 · 记忆体系 · 人之学与模型训练，本是同源。",
    },
    accent: "#7796f6",
    glyph: "graph",
  },
  {
    id: "blue",
    index: "02",
    name: "DeepBlue",
    han: "深度计算",
    english: { en: "Computation", zh: "计算" },
    tagline: {
      en: "Strengthen computational power and logical reasoning.",
      zh: "强化算力与逻辑之推演。",
    },
    body: {
      en: "Mathematics. Logic. Algorithms. Simulation. Optimization. Symbolic systems. Distributed computing. Computational civilization. Once a thought becomes computable, it acquires gravity.",
      zh: "数学、逻辑、算法、仿真、优化、符号系统、分布式计算、计算文明。当思想可被计算，其便具有引力。",
    },
    themes: [
      { en: "Mathematics", zh: "数学" },
      { en: "Logic", zh: "逻辑" },
      { en: "Algorithms", zh: "算法" },
      { en: "Simulation", zh: "仿真" },
      { en: "Optimization", zh: "优化" },
      { en: "Symbolic systems", zh: "符号系统" },
      { en: "Distributed computing", zh: "分布式计算" },
      { en: "Computational civilization", zh: "计算文明" },
    ],
    visuals: [
      { en: "Floating equations", zh: "悬浮方程" },
      { en: "GPU clusters", zh: "GPU 阵列" },
      { en: "Quantum grids", zh: "量子格点" },
      { en: "Recursive geometry", zh: "递归几何" },
    ],
    insight: {
      en: "Civilization advances when thought becomes computable.",
      zh: "当思想可被计算，文明便开始跃迁。",
    },
    artifact: {
      en: "Equation engines · computation timelines · logic visualized as terrain.",
      zh: "方程之引擎 · 计算之时线 · 逻辑化为山川。",
    },
    accent: "#4d72de",
    glyph: "matrix",
  },
  {
    id: "mind",
    index: "03",
    name: "DeepMind",
    han: "深度思维",
    english: { en: "Thinking", zh: "思维" },
    tagline: {
      en: "Develop abstract reasoning and decision-making abilities.",
      zh: "开发抽象之思与决断之能。",
    },
    body: {
      en: "Consciousness. Strategy. Abstraction. Philosophy. Systems thinking. Probabilistic reasoning. Intelligence amplification. To think is to simulate futures before reality arrives.",
      zh: "意识、策略、抽象、哲学、系统思维、概率推理、智能增益。所谓思维，是在现实降临之前先行模拟未来。",
    },
    themes: [
      { en: "Consciousness", zh: "意识" },
      { en: "Strategy", zh: "策略" },
      { en: "Abstraction", zh: "抽象" },
      { en: "Philosophy", zh: "哲学" },
      { en: "Systems thinking", zh: "系统思维" },
      { en: "Probabilistic reasoning", zh: "概率推理" },
      { en: "Intelligence amplification", zh: "智能增益" },
    ],
    visuals: [
      { en: "Branching decision trees", zh: "分形决策树" },
      { en: "Possibility universes", zh: "可能性宇宙" },
      { en: "Abstract dimensional spaces", zh: "抽象维度空间" },
      { en: "Recursive mirrors", zh: "递归之镜" },
    ],
    insight: {
      en: "Thinking is the ability to simulate futures before reality arrives.",
      zh: "思维，是先于现实而预演未来的能力。",
    },
    artifact: {
      en: "Decision simulations · reasoning maps · cognitive layers laid bare.",
      zh: "决策推演 · 推理之图 · 认知层次显形。",
    },
    accent: "#a9bfff",
    glyph: "tree",
  },
  {
    id: "seek",
    index: "04",
    name: "DeepSeek",
    han: "深度求索",
    english: { en: "Exploration", zh: "求索" },
    tagline: {
      en: "Explore the unknown through discovery and search.",
      zh: "于未知之中，发现与搜寻。",
    },
    body: {
      en: "Exploration. Science. Frontier technology. Curiosity. Discovery engines. Internet search. Space exploration. Unknown territories. Every civilization expands by converting the unknown into the known.",
      zh: "探索、科学、前沿科技、好奇、发现引擎、互联网检索、太空航行、未知疆域。一切文明的扩张，都是将未知化为已知。",
    },
    themes: [
      { en: "Exploration", zh: "探索" },
      { en: "Science", zh: "科学" },
      { en: "Frontier technology", zh: "前沿科技" },
      { en: "Curiosity", zh: "好奇" },
      { en: "Discovery engines", zh: "发现引擎" },
      { en: "Search & retrieval", zh: "搜索与检索" },
      { en: "Space exploration", zh: "太空探索" },
      { en: "Unknown territories", zh: "未知疆域" },
    ],
    visuals: [
      { en: "Cosmic maps", zh: "星图" },
      { en: "Dark oceans", zh: "暗洋" },
      { en: "Search interfaces", zh: "求索界面" },
      { en: "Explorers crossing dimensions", zh: "跨维度的探险者" },
    ],
    insight: {
      en: "Every civilization expands by converting the unknown into the known.",
      zh: "一切文明的扩张，皆是将未知化为已知。",
    },
    artifact: {
      en: "Exploration timeline · map of discovery · the frontier as landscape.",
      zh: "探索之时线 · 发现之地图 · 前沿即风景。",
    },
    accent: "#dde2ee",
    glyph: "compass",
  },
  {
    id: "do",
    index: "05",
    name: "DeepDo",
    han: "深度行动",
    english: { en: "Execution", zh: "行动" },
    tagline: {
      en: "Translate cognition into real-world actions.",
      zh: "化认知为现实之行。",
    },
    body: {
      en: "Engineering. Operations. Automation. Robotics. Execution systems. Implementation. Productivity. Embodied intelligence. Action is intelligence materialized into reality.",
      zh: "工程、运营、自动化、机器人、执行系统、落地实现、生产力、具身智能。行动，是智能在现实中的显化。",
    },
    themes: [
      { en: "Engineering", zh: "工程" },
      { en: "Operations", zh: "运营" },
      { en: "Automation", zh: "自动化" },
      { en: "Robotics", zh: "机器人" },
      { en: "Execution systems", zh: "执行体系" },
      { en: "Implementation", zh: "实施" },
      { en: "Productivity", zh: "生产力" },
      { en: "Embodied intelligence", zh: "具身智能" },
    ],
    visuals: [
      { en: "Robotic systems", zh: "机械体" },
      { en: "Factories of cognition", zh: "认知工厂" },
      { en: "Operational pipelines", zh: "运作管线" },
      { en: "Autonomous agents at work", zh: "自主体执行任务" },
    ],
    insight: {
      en: "Action is intelligence materialized into reality.",
      zh: "行动，是智能在现实中的成形。",
    },
    artifact: {
      en: "Workflow engines · execution pipelines · the orchestration of agents.",
      zh: "工作流引擎 · 执行管线 · 智能体的调度。",
    },
    accent: "#7796f6",
    glyph: "pipeline",
  },
  {
    id: "make",
    index: "06",
    name: "DeepMake",
    han: "深度创世",
    english: { en: "Creation", zh: "创世" },
    tagline: {
      en: "Generate new structures, systems, and value.",
      zh: "生新结构、新体系、新价值。",
    },
    body: {
      en: "Invention. Creativity. Generative systems. Startups. Architecture. Worldbuilding. Synthetic media. Civilization design. Creation is the recursive expansion of possibility space.",
      zh: "发明、创造、生成式系统、初创、建筑、造世、合成媒介、文明设计。创造，是可能性空间的递归扩张。",
    },
    themes: [
      { en: "Invention", zh: "发明" },
      { en: "Creativity", zh: "创造" },
      { en: "Generative systems", zh: "生成系统" },
      { en: "Startups", zh: "初创" },
      { en: "Architecture", zh: "建构" },
      { en: "Worldbuilding", zh: "造世" },
      { en: "Synthetic media", zh: "合成媒介" },
      { en: "Civilization design", zh: "文明设计" },
    ],
    visuals: [
      { en: "Worlds being generated", zh: "世界正在生成" },
      { en: "Code becoming cities", zh: "代码化为城市" },
      { en: "AI-designed architectures", zh: "AI 设计的结构" },
      { en: "Expanding creative universes", zh: "扩张中的造物宇宙" },
    ],
    insight: {
      en: "Creation is the recursive expansion of possibility space.",
      zh: "创造，是可能性空间的递归扩张。",
    },
    artifact: {
      en: "Generative systems · startup ecosystems · interfaces to build worlds.",
      zh: "生成之器 · 初创之生态 · 造世之界面。",
    },
    accent: "#a9bfff",
    glyph: "grid",
  },
  {
    id: "lead",
    index: "07",
    name: "DeepLead",
    han: "深度主宰",
    english: { en: "Leadership", zh: "主宰" },
    tagline: {
      en: "Orchestrate, coordinate, and govern complex systems.",
      zh: "统御、协调、治理繁复之系统。",
    },
    body: {
      en: "Governance. Coordination. Leadership. Networks. Institutions. Cybernetics. Civilization-scale systems. AI governance. Leadership is the alignment of many intelligences toward one direction.",
      zh: "治理、协调、统御、网络、制度、控制论、文明级系统、AI 治理。统御，是令众多智能朝向同一方向。",
    },
    themes: [
      { en: "Governance", zh: "治理" },
      { en: "Coordination", zh: "协调" },
      { en: "Leadership", zh: "统御" },
      { en: "Networks", zh: "网络" },
      { en: "Institutions", zh: "制度" },
      { en: "Cybernetics", zh: "控制论" },
      { en: "Civilization-scale systems", zh: "文明级系统" },
      { en: "AI governance", zh: "AI 治理" },
    ],
    visuals: [
      { en: "Planetary control systems", zh: "行星级控制" },
      { en: "Interconnected civilizations", zh: "互联的文明" },
      { en: "Command interfaces", zh: "指挥界面" },
      { en: "Network orchestration layers", zh: "网络编排层" },
    ],
    insight: {
      en: "Leadership is the ability to align many intelligences toward one direction.",
      zh: "统御，是令众多智能朝向同一方向的能力。",
    },
    artifact: {
      en: "Global systems · governance simulations · civilization orchestration.",
      zh: "全球之系统 · 治理之推演 · 文明之调度。",
    },
    accent: "#4d72de",
    glyph: "network",
  },
];

export const intro = {
  brand: { en: "DEEP", zh: "DEEP" },
  subtitle: {
    en: "The Seven Layers of Human Capability Evolution",
    zh: "人类能力演化的七重深度",
  },
  meta: {
    en: "A civilization operating manual — an interface between intelligence and reality.",
    zh: "文明的运行手册——智能与现实的接口。",
  },
  scroll: { en: "Scroll to descend", zh: "向下推演" },
};

export const stack = {
  title: { en: "The Stack", zh: "层次之栈" },
  body: {
    en: "Learning → Computation → Thinking → Exploration → Action → Creation → Leadership. Each layer feeds the next, then loops back, refining the whole.",
    zh: "学习 → 计算 → 思维 → 求索 → 行动 → 创世 → 主宰。每一层皆为下一层之基，而后回环，淬炼整体。",
  },
};

export const closing = {
  eyebrow: { en: "Beyond Deep", zh: "深度之外" },
  title: {
    en: "Intelligence learning to govern reality itself.",
    zh: "智能逐渐学会统御现实本身。",
  },
  body: {
    en: "Learning, computation, thinking, exploration, action, creation, leadership — not a business framework, but the evolutionary stack of intelligence; the operating system of civilization; the recursive ascent from mind to cosmos.",
    zh: "学习、计算、思维、求索、行动、创世、主宰——非商业框架，乃智能之进化栈、文明之操作系统，从心智向宇宙的递归攀升。",
  },
  quote: {
    en: "Civilization is intelligence learning to govern reality itself.",
    zh: "文明，是智能逐渐学会统御现实本身。",
  },
  sign: {
    en: "An entry in the Psyverse · a map of cognitive evolution.",
    zh: "Psyverse 之一卷 · 一张认知演化之图。",
  },
};
