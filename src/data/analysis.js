export const trendAnalysis = {
  title: "AI 开源生态趋势分析",
  lastUpdated: "2026-03-27",
  
  summary: "当前 AI 开源生态正在经历从「单体智能」向「多体协作」的范式转变，Agent 框架成为核心战场。",
  
  hotspots: [
    {
      category: "🤖 Agent 框架",
      projects: ["superpowers", "everything-claude-code", "deer-flow", "last30days-skill"],
      corePoints: [
        "从 prompt 工程 → Agent 编排",
        "多代理协作 + 工具调用",
        "技能(Skill)系统成为标配",
        "记忆/记忆层成为基础设施"
      ],
      whyHot: "GPT 能力已到平台期，真正的价值在于如何高效调用模型完成任务"
    },
    {
      category: "🧠 上下文管理",
      projects: ["OpenViking", "supermemory", "claude-subconscious"],
      corePoints: [
        "Context 是稀缺资源",
        "分层记忆(短期/长期/向量)",
        "文件即数据库范式",
        "自我进化的 Agent"
      ],
      whyHot: "模型上下文窗口有限，必须高效管理「记忆」来扩展能力边界"
    },
    {
      category: "🛠️ 开发者工具",
      projects: ["oh-my-claudecode", "claude-hud", "learn-claude-code", "claude-skills"],
      corePoints: [
        "IDE 与 AI 深度集成",
        "Agent 辅助编程普及",
        "Skills/Plugins 生态爆发",
        "零学习曲线"
      ],
      whyHot: "编程门槛持续降低，『会说话就能编程』正在成为现实"
    },
    {
      category: "🌐 垂直领域",
      projects: ["TradingAgents", "worldmonitor", "MiroFish"],
      corePoints: [
        "金融/监控/科研专用 Agent",
        "多代理协作解决复杂任务",
        "实时数据 + AI 推理",
        "预测市场数据融合"
      ],
      whyHot: "通用模型已足够，垂直场景需要深度领域知识"
    },
    {
      category: "🔧 基础设施",
      projects: ["OpenSandbox", "browser (Lightpanda)", "Scrapling"],
      corePoints: [
        "沙箱安全执行",
        "AI 专用浏览器",
        "数据抓取/处理",
        "Rust/Zig 重写性能关键模块"
      ],
      whyHot: "Agent 需要安全执行环境和真实世界交互能力"
    }
  ],
  
  historyComparison: {
    currentPhase: "2026年：Agent 元年",
    analogy: "≈ 1995-1998 年的 Web 开发",
    
    // 时间轴数据
    timeline: [
      {
        year: "1995",
        title: "🌐 Web 革命爆发",
        events: [
          "JavaScript 诞生",
          "Netscape IPO",
          "Perl CGI 主导Web",
          "Yahoo! 成立"
        ],
        color: "#ff6b6b"
      },
      {
        year: "1996",
        title: "📜 标准初现",
        events: [
          "CSS 规范发布",
          "IE vs Netscape 浏览器大战",
          "Apache 统治服务器",
          "首批个人网站兴起"
        ],
        color: "#feca57"
      },
      {
        year: "1997",
        title: "🚀 巨头入场",
        events: [
          "Google 成立",
          "Java Applet 流行",
          "Web 框架萌芽",
          "电商起步"
        ],
        color: "#48dbfb"
      },
      {
        year: "1998",
        title: "💎 黄金时代",
        events: [
          "PHP3 发布",
          "开源运动兴起",
          "50万+ 开源项目",
          "Dot-com 泡沫顶峰"
        ],
        color: "#1dd1a1"
      },
      {
        year: "→",
        title: "",
        events: [],
        color: "transparent",
        isArrow: true
      },
      {
        year: "2024",
        title: "🤖 Agent 觉醒",
        events: [
          "Claude Code 发布",
          "Cursor 引爆市场",
          "GPT-4o 多模态",
          "Windsurf 被收购"
        ],
        color: "#5f27cd"
      },
      {
        year: "2025",
        title: "🔥 框架战国",
        events: [
          "100+ Agent 框架发布",
          "Memory/Context 层兴起",
          "多代理协作成熟",
          "AI IDE 全面爆发"
        ],
        color: "#ff9ff3"
      },
      {
        year: "2026",
        title: "⚡ Agent 元年",
        events: [
          "Agent Store 出现",
          "零代码编程普及",
          "200万+ AI 项目",
          "下一个巨头诞生中..."
        ],
        color: "#00d4ff"
      }
    ],
    
    evidence: [
      {
        era: "1995-1998 Web 革命",
        totalProjects: "~50万开源项目（2000年）",
        keyPlayers: ["Netscape", "Yahoo!", "Apache", "Perl"],
        characteristics: ["脚本为王", "门槛极低", "无标准", "创业潮"]
      },
      {
        era: "2024-2026 AI Agent 革命",
        totalProjects: "~200万 AI 相关项目（2026）",
        keyPlayers: ["Anthropic", "OpenAI", "Microsoft", "Google"],
        characteristics: ["Prompt 为王", "门槛极低", "框架混战", "Agent 创业潮"]
      }
    ],
    
    details: [
      {
        then: "Perl/CGI 写网页",
        now: "Prompt 写代码",
        explanation: "都是『脚本式』开发，门槛低但难维护",
        evidence: "GitHub 已有 1000+ Agent 相关项目"
      },
      {
        then: "Apache + HTML",
        now: "Agent + Tools",
        explanation: "基础框架成熟，差异化在生态",
        evidence: "superpowers 已有 11.7 万 stars"
      },
      {
        then: "LAMP stack 出现",
        now: "Agent + Memory + Skills",
        explanation: "堆栈式架构标准化",
        evidence: "OpenViking 等上下文管理项目兴起"
      },
      {
        then: "Yahoo! 手工目录",
        now: "AI 爬虫/摘要",
        explanation: "信息组织方式变革",
        evidence: "last30days-skill 3天 1万+ stars"
      },
      {
        then: "Startup 暴增",
        now: "AI Agent Startup 暴增",
        explanation: "创业门槛史上最低",
        evidence: "每周上百个 AI Agent 项目发布"
      }
    ],
    
    keyInsight: "当前正处于『框架战国时代』——正如 1995 年各种 Web 框架混战，最终谁会胜出尚不确定，但一定会诞生下一代巨头。",
    
    furtherAnalysis: [
      {
        title: "为什么是现在？",
        points: [
          "模型能力达到『可用』门槛（GPT-4 / Claude 3.5）",
          "Token 成本下降 90%+",
          "上下文窗口突破 100K",
          "开发者生态成熟（Skills, Plugins）"
        ]
      },
      {
        title: "和移动互联网对比",
        points: [
          "2010: iPhone 4 + App Store = 创业潮",
          "2026: Claude Code + Agent Store = 编程革命",
          "相似点：门槛降低 + 平台效应",
          "不同点：软件吞噬世界 → AI 吞噬软件"
        ]
      },
      {
        title: "技术奇点临近？",
        points: [
          "Agent 组合能力指数级增长",
          "Memory 让 AI 有『长期记忆』",
          "Tools 让 AI 有『四肢』",
          "但『意识』仍未出现"
        ]
      }
    ]
  },
  
  prediction: {
    title: "未来 6 个月趋势预测",
    points: [
      "Agent 框架洗牌：活下来的不超 5 家",
      "Memory/Context 层成为标配",
      "多模态 Agent 爆发",
      "『Agent Store』可能出现",
      "编程真正变成『产品设计』"
    ]
  }
};
