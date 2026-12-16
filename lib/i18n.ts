// CHANFER Group — locale dictionary (i18n-spec.md §2.2, zh-content.md §0.1).
// Frozen top-level keys: ui / home / about / capabilities / credentials / group / contact.
// Numbers, dates, phone numbers and image paths stay in lib/data.ts; where a visual
// string needs one, a {token} placeholder is filled by the view with fill().

export type Locale = "en" | "zh";
export const hasLocale = (v: string): v is Locale => v === "en" || v === "zh";

export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => String(vars[key] ?? ""));
}

// Button labels in the field index include the decorative arrow; the shipped DOM
// renders that arrow in its own <span>, so strip it before rendering the label.
export const withoutArrow = (label: string): string => label.replace(/\s*→$/, "");

// Internal links: English pages keep root paths, Chinese pages use the /zh/ prefix.
export const localHref = (locale: Locale, path: string): string =>
  locale === "zh" ? `/zh${path}` : path;

// Claim is frozen verbatim in BOTH locales. The Chinese version has NO full stop;
// lib/data.ts GROUP.claimCn (with a full stop) is deliberately NOT used here.
const CLAIM_EN = "We don't just sell machines. We understand your industry.";
const CLAIM_ZH = "我们不只卖设备，我们懂你的行业";
const RESPONSIBILITY_ZH = "一个集团、一个品牌、一个合同主体、一个责任方";

type Hero = { eyebrow: string; h1: string; lead: string; cn: string; alt: string };
type Step = { num: string; title: string; desc: string };
type Figure = { alt: string; num: string; caption: string; em: string };

type UiDictionary = {
  claim: string;
  skipLink: string;
  topbar: { left: string; right: string };
  nav: {
    brandMain: string;
    about: string;
    industries: string;
    capabilities: string;
    credentials: string;
    group: string;
    contact: string;
    cta: string;
    industriesList: string[];
    statusLive: string;
    statusPlanned: string;
    aria: { menuOpen: string; menuClose: string; primary: string; newTab: string };
    industryNewTab: string;
  };
  switcher: { en: string; zh: string; toEn: string; toZh: string };
  footer: {
    groups: [string, string, string];
    links: { about: string; group: string; capabilities: string; credentials: string; contact: string };
    industryNewTab: string;
    copyright: string;
    responsibility: string;
    location: string;
    whatsappAria: string;
  };
  buttons: {
    talkToEngineer: string;
    visitSite: string;
    backHome: string;
    contactUs: string;
  };
  lightbox: { viewCertificate: string; close: string; dialogLabel: string };
  notFound: { eyebrow: string; h1: string; body: string };
  aria: { keyFigures: string; coreProcesses: string; plannedIndustries: string };
  enquiry: {
    kicker: string;
    h2: string;
    cn: string;
    required: string;
    optional: string;
    labels: { product: string; output: string; market: string; scope: string; note: string };
    placeholders: { product: string; output: string; market: string; scope: string; note: string };
    options: { singleMachine: string; fullLine: string };
    errors: { product: string; output: string };
    submit: string;
    sending: string;
    status: { sent: string; fallback: string };
    fallback: { copied: string; copyEmail: string };
    aria: { whatsapp: string; newTab: string };
  };
};

type HomeDictionary = {
  eyebrow: string;
  h1: string;
  h1Line2: string;
  lead: string;
  cn: string;
  primaryCta: string;
  secondaryCta: string;
  heroAlt: string;
  stats: { value: string; label: string }[];
  statement: { h2: string; h2Tail: string; cn: string; body: string; alt: string };
  whoWeAre: { kicker: string; h2: string; body: string; link: string; figures: Figure[] };
  badges: { title: string; desc: string }[];
  howWeWork: { kicker: string; h2: string; body: string };
  industries: {
    head: { kicker: string; h2: string; body: string };
    note: string;
    statusLive: string;
    statusPlanned: string;
    visit: string;
    industryAlts: Record<string, string>;
  };
  capabilityRail: {
    head: { kicker: string; h2: string; body: string };
    fact: string;
    figure: Figure;
    cta: string;
  };
  ctaBand: { h2: string; body: string; cta: string };
};

type AboutDictionary = {
  hero: Hero;
  position: { kicker: string; h2: string; p1: string; p2: string; link: string; cn: string };
  entitiesIntro: { kicker: string; h2: string; body: string; link: string; figure: Figure };
  commitments: { kicker: string; h2: string; steps: Step[] };
  ctaBand: { h2: string; body: string; cta: string };
};

type CapabilitiesDictionary = {
  hero: Hero;
  wideFigure: Figure;
  qualification: { kicker: string; h2: string; body: string; steps: Step[]; link: string };
  ctaCard: { h4: string; body: string; cta: string };
  ctaBand: { h2: string; body: string; cta: string };
};

type CredentialsDictionary = {
  hero: Hero;
  certWall: { kicker: string; h2: string; holder: string; num: string; kickerLabel: string };
  statement: string;
  engineeringTeam: { kicker: string; h2: string; body: string; cn: string; figure: Figure };
  inTheField: {
    kicker: string;
    h2: string;
    body: string;
    cn: string;
    alt: string;
    h3: string;
    lead: string;
    link: string;
  };
  ctaBand: { h2: string; body: string; cta: string; cn: string };
};

type GroupDictionary = {
  hero: Hero;
  companies: { kicker: string; h2: string; tags: string[]; note: string; structure: Figure };
  industrySites: {
    kicker: string;
    h2: string;
    body: string;
    wideFigure: Figure;
    statusLive: string;
    statusPlanned: string;
    statusPlannedTag: string;
    visit: string;
    industryAlts: Record<string, string>;
  };
  ctaBand: { h2: string; body: string; cta: string };
};

type ContactDictionary = {
  hero: Hero;
  directContact: {
    tag: string;
    h3: string;
    cn: string;
    labels: { email: string; tel: string; whatsapp: string };
    note: string;
    whatsappAria: string;
  };
  whatToTellUs: { tag: string; h3: string; cn: string; items: string[]; note: string };
  enquiryForm: { kicker: string; h2: string; cn: string };
  companies: { h3: string; lines: string[]; fine: string };
  ctaBand: { h2: string; body: string; cta: string };
};

export type Dictionary = {
  ui: UiDictionary;
  home: HomeDictionary;
  about: AboutDictionary;
  capabilities: CapabilitiesDictionary;
  credentials: CredentialsDictionary;
  group: GroupDictionary;
  contact: ContactDictionary;
};

const en: Dictionary = {
  ui: {
    claim: CLAIM_EN,
    skipLink: "Skip to content",
    topbar: {
      left: "Manufacturing roots since {rootsSince} · {patents} patents · {clients} clients worldwide",
      right: "One accountable partner",
    },
    nav: {
      brandMain: "CHANFER",
      about: "About",
      industries: "Industries",
      capabilities: "Capabilities",
      credentials: "Credentials",
      group: "Our Group",
      contact: "Contact",
      cta: "Talk to an Engineer",
      industriesList: [
        "Home & Personal Care",
        "Cards & Board Games",
        "Pharmaceutical",
        "Sauces & Pastes",
        "Beverages",
        "Solid Food",
      ],
      statusLive: "LIVE",
      statusPlanned: "Coming soon",
      aria: {
        menuOpen: "Open menu",
        menuClose: "Close menu",
        primary: "Primary navigation",
        newTab: "opens in a new tab",
      },
      industryNewTab: "{name}, {domain} — opens in a new tab",
    },
    switcher: { en: "EN", zh: "中文", toEn: "Switch to English", toZh: "Switch to Chinese" },
    footer: {
      groups: ["Group", "Industries", "Contact"],
      links: {
        about: "About CHANFER",
        group: "Our Companies",
        capabilities: "Capabilities",
        credentials: "Credentials",
        contact: "Contact",
      },
      industryNewTab: "{name} — opens in a new tab",
      copyright:
        "© 2026 CHANFER Group. Dongguan Chanfer Intelligent Packing Technology Co., Ltd · Guangzhou Chanfer Intelligent Equipment Co., Ltd",
      responsibility: "One group, one brand, one contract, one accountable partner.",
      location: "Guangzhou · Dongguan, China",
      whatsappAria: "WhatsApp {whatsapp} — opens in a new tab",
    },
    buttons: {
      talkToEngineer: "Talk to an Engineer →",
      visitSite: "Visit site →",
      backHome: "Back to Homepage →",
      contactUs: "Contact Us →",
    },
    lightbox: {
      viewCertificate: "View certificate: {alt}",
      close: "Close certificate view",
      dialogLabel: "Certificate viewer",
    },
    notFound: {
      eyebrow: "404 · Page Not Found",
      h1: "This page doesn't exist.",
      body: "The page you're looking for may have moved. Explore the group instead.",
    },
    aria: {
      keyFigures: "Key figures",
      coreProcesses: "Five core processes",
      plannedIndustries: "Industry sites in preparation",
    },
    enquiry: {
      kicker: "Send Your Enquiry",
      h2: "Help us understand your project",
      cn: "告诉我们这些信息，回复更快",
      required: "*",
      optional: "optional",
      labels: {
        product: "Product",
        output: "Target output",
        market: "Market",
        scope: "Scope",
        note: "Note",
      },
      placeholders: {
        product: "e.g. shampoo bottles, 500 ml PET",
        output: "e.g. 6,000 bottles/hour",
        market: "e.g. Germany — CE compliance required",
        scope: "Please select",
        note: "Anything else we should know about your product or line?",
      },
      options: { singleMachine: "Single machine", fullLine: "Full line" },
      errors: {
        product: "Please tell us your product or packaging format.",
        output: "Please tell us your target output, for example bottles per hour.",
      },
      submit: "Send Your Enquiry →",
      sending: "Opening your email app…",
      status: {
        sent: "Your email app should open with the enquiry pre-filled. Send it to reach our engineer.",
        fallback: "No email app opened. Copy our address, or call / message us directly.",
      },
      fallback: { copied: "Copied ✓", copyEmail: "Copy {email}" },
      aria: { whatsapp: "WhatsApp {whatsapp}, opens in a new tab", newTab: "opens in a new tab" },
    },
  },
  home: {
    eyebrow: "CHANFER Group · Industry-Specific Packaging Solutions",
    h1: "We don't just sell machines.",
    h1Line2: "We understand your industry.",
    lead: "We build packaging lines around how your industry produces — from our own base in Dongguan since {rootsSince}.",
    // The shipped English page uses GROUP.claimCn (WITH a full stop) here; keep it
    // byte-identical. The Chinese page uses the no-full-stop frozen claim instead.
    cn: "我们不只卖设备，我们懂你的行业。",
    primaryCta: "Talk to an Engineer →",
    secondaryCta: "Explore Our Capabilities →",
    heroAlt: "CHANFER 东莞车间设备阵列实景",
    stats: [
      { value: "{rootsSince}", label: "Manufacturing roots" },
      { value: "{patents}", label: "Patents" },
      { value: "{clients}", label: "Clients worldwide" },
      { value: "{verticals}", label: "Industry verticals" },
    ],
    statement: {
      h2: "One group, one brand, one contract,",
      h2Tail: "one accountable partner.",
      cn: RESPONSIBILITY_ZH,
      body: "Dongguan builds. Guangzhou sells and integrates. Two legally distinct companies. One responsible party.",
      alt: "CHANFER 车间绿白设备阵列实景",
    },
    whoWeAre: {
      kicker: "Who We Are",
      h2: "Manufacturing at the core.",
      body: "Our Dongguan factory, our engineering team and {patents} patents sit behind every line we deliver.",
      link: "How the group is structured →",
      figures: [
        {
          alt: "CHANFER manufacturing base in Dongguan",
          num: "01",
          caption: "Group manufacturing base · Dongguan",
          em: "东莞制造基地",
        },
        {
          alt: "CHANFER assembly and testing workshop",
          num: "02",
          caption: "Assembly & testing workshop",
          em: "装配与测试车间",
        },
      ],
    },
    badges: [
      { title: "Manufacturing since {rootsSince}", desc: "Our own factory in Dongguan." },
      { title: "{patents} patents", desc: "Built into every line we deliver." },
      { title: "{clients} clients", desc: "Served across international markets." },
      { title: "Turnkey delivery", desc: "Design, FAT, install, train." },
    ],
    howWeWork: {
      kicker: "How We Work",
      h2: "Not a machine catalogue. An industry solution.",
      body: "We start from your product and production reality.",
    },
    industries: {
      head: {
        kicker: "Industries We Serve",
        h2: "Dedicated solutions, built per industry.",
        body: "Each industry has its own production logic. Each gets its own solution site.",
      },
      note: "Four more industry sites are in preparation.",
      statusLive: "LIVE",
      statusPlanned: "Coming soon",
      visit: "Visit site →",
      industryAlts: {},
    },
    capabilityRail: {
      head: {
        kicker: "Equipment Capability Map",
        h2: "One capability map. Every process.",
        body: "We organise equipment by what it does. Not by brand.",
      },
      fact: "",
      figure: {
        alt: "Packaging equipment array on the CHANFER production floor",
        num: "05",
        caption: "From filling to inspection — one continuous line",
        em: "灌装到检测，整线贯通",
      },
      cta: "View the Full Capability Map →",
    },
    ctaBand: {
      h2: "Let's talk about your line.",
      body: "Tell us your product, target output and market. We'll come back with an industry-specific solution.",
      cta: "Talk to an Engineer →",
    },
  },
  about: {
    hero: {
      eyebrow: "About Us",
      h1: "Manufacturing-backed. Industry-focused.",
      lead: "We start with your industry and engineer the line around your process.",
      cn: "以制造为根基的行业解决方案集团",
      alt: "CHANFER 东莞制造基地实景",
    },
    position: {
      kicker: "Our Position",
      h2: CLAIM_EN,
      p1:
        "Most equipment companies sell from a catalogue. We start with your product, your constraints and your market. " +
        "Then we engineer the line around them.",
      p2:
        "Dongguan manufacturing since {rootsSince}. {patents} patents. Single-point responsibility from engineering to after-sales.",
      link: "See our certifications and patents →",
      cn: "CHANFER 集团以制造为根基，整合中国制造的优质设备能力，按客户行业重新组合，提供真正适配行业工艺的交钥匙解决方案。",
    },
    entitiesIntro: {
      kicker: "One group, two entities",
      h2: "Two legally distinct companies. One brand.",
      body:
        "Dongguan manufactures. Guangzhou sells and integrates. The manufacturing base and the international sales " +
        "company work under one brand with one point of contact.",
      link: "See the full company profiles →",
      figure: {
        alt: "CHANFER engineering, assembly and FAT workshop",
        num: "02",
        caption: "Engineering, assembly and FAT under one roof.",
        em: "研发、装配与出厂测试",
      },
    },
    commitments: {
      kicker: "What We Stand For",
      h2: "Our commitments",
      steps: [
        { num: "01", title: "Industry depth", desc: "Real understanding of each industry's process, not generic claims." },
        { num: "02", title: "Engineering rigour", desc: "Selection and integration standards applied to every line we build." },
        { num: "03", title: "Single responsibility", desc: "One accountable partner from enquiry to after-sales." },
        { num: "04", title: "Long-term support", desc: "Lifecycle service, spare parts and continuous optimisation." },
      ],
    },
    ctaBand: {
      h2: "Work with a partner who knows your industry.",
      body: "Tell us about your product and production goals.",
      cta: "Talk to an Engineer →",
    },
  },
  capabilities: {
    hero: {
      eyebrow: "Equipment Capability Map",
      h1: "One capability map. Every process.",
      lead: "We organise equipment by what it does — not by brand — and set one standard for every process.",
      cn: "按工艺能力组织设备，而非按品牌",
      alt: "CHANFER 车间设备细节实景",
    },
    wideFigure: {
      alt: "Stainless steel conveyors and packaging equipment on the CHANFER production floor",
      num: "01",
      caption: "Every process, specified to one standard.",
      em: "全工艺段统一选型标准",
    },
    qualification: {
      kicker: "How We Qualify Equipment",
      h2: "Selection is an engineering discipline.",
      body:
        "We don't resell machines from a catalogue. Every machine is specified against your process and qualified " +
        "to group standards.",
      steps: [
        {
          num: "01",
          title: "Stability testing",
          desc: "Continuous-run testing and failure-rate data before equipment enters our network.",
        },
        {
          num: "02",
          title: "Compliance verification",
          desc: "CE, FDA, EHEDG and GMP requirements checked against your market.",
        },
        { num: "03", title: "FAT standards", desc: "Defined acceptance criteria and test procedures before shipment." },
        { num: "04", title: "After-sales cover", desc: "Spare-parts response, remote diagnostics and on-site service." },
      ],
      link: "See the company's own certificates →",
    },
    ctaCard: {
      h4: "Need something else?",
      body:
        "Tell us your product and process constraints. We specify and qualify the right equipment within our group " +
        "supply network — and take responsibility for the whole line.",
      cta: "Talk to an Engineer →",
    },
    ctaBand: {
      h2: "Let's design your line.",
      body: "We'll match the right processes and equipment to your industry.",
      cta: "Talk to an Engineer →",
    },
  },
  credentials: {
    hero: {
      eyebrow: "Credentials",
      h1: "The credentials behind the line.",
      lead: "These credentials belong to our Dongguan manufacturing company — the team that builds your line.",
      cn: "资质与工程团队 · 东莞制造根基 2011",
      alt: "CHANFER 车间设备阵列实景",
    },
    certWall: {
      kicker: "Certifications & Compliance",
      h2: "Four reasons to check the paperwork.",
      holder: "资质权利人：东莞市长发智能包装科技有限公司 · 母公司/工厂",
      num: "04",
      kickerLabel: "View certificate",
    },
    statement: "Every credential below is held by our parent manufacturing company in Dongguan.",
    engineeringTeam: {
      kicker: "Engineering Team",
      h2: "The people who build your line.",
      body:
        "Our engineers work in our own factory in Dongguan. Manufacturing roots there since {rootsSince} — 15 years " +
        "of building packaging lines. They specify, assemble and test before anything ships. From process design to FAT, " +
        "one engineering team stays with your project.",
      cn: "从设计到出厂测试，东莞工程团队负责",
      figure: {
        alt: "CHANFER engineers assembling and testing packaging lines in the Dongguan factory",
        num: "03",
        caption: "Engineers assembling and testing a packaging line in Dongguan.",
        em: "东莞工程团队装配与测试",
      },
    },
    inTheField: {
      kicker: "In the Field",
      h2: "Built to run, not just to ship.",
      body:
        "Our lines work through long production shifts. They are specified for your output target and installed on your " +
        "floor. Support stays with you after commissioning.",
      cn: "设备在客户产线持续运行 · 不点名客户",
      alt: "CHANFER packing machine running on a production floor",
      h3: "A line that stays with you.",
      lead: "Specified for your output, installed on your floor, supported after commissioning.",
      link: "How our engineering team works →",
    },
    ctaBand: {
      h2: "Talk to the team that builds it.",
      body: "Tell us your product and target output. We'll come back with an industry-specific solution.",
      cta: "Talk to an Engineer →",
      cn: "把产品和产能目标告诉我们，工程师回复方案",
    },
  },
  group: {
    hero: {
      eyebrow: "Our Group",
      h1: "One group. Two companies. Six industries.",
      lead: "One brand across manufacturing, sales and six industry verticals.",
      cn: "一个集团，两个实体，覆盖 6 个行业",
      alt: "CHANFER 车间设备阵列实景",
    },
    companies: {
      kicker: "The Companies",
      h2: "Two entities. One accountable group.",
      tags: ["PARENT COMPANY · MANUFACTURING", "SUBSIDIARY · INTERNATIONAL SALES"],
      note: "Two entities, one brand, one point of contact.",
      structure: {
        alt:
          "CHANFER group structure: Dongguan parent company, Guangzhou subsidiary, and the specialist manufacturing network behind them",
        num: "02",
        caption: "One group, two entities, one manufacturing network.",
        em: "双实体 · 制造协作网络",
      },
    },
    industrySites: {
      kicker: "Industry Solution Sites",
      h2: "Dedicated sites, built for each industry.",
      body: "Each site speaks its industry's language, all under one group.",
      wideFigure: {
        alt: "CHANFER packaging line configured for a specific industry",
        num: "03",
        caption: "One capability map, configured per industry.",
        em: "按行业重组工艺路径",
      },
      statusLive: "LIVE",
      statusPlanned: "Coming soon",
      statusPlannedTag: "PLANNED",
      visit: "Visit site →",
      industryAlts: {},
    },
    ctaBand: {
      h2: "Not sure which solution fits?",
      body: "Describe your product. We'll point you to the right team.",
      cta: "Talk to an Engineer →",
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact Us",
      h1: "Let's talk about your line.",
      lead:
        "Tell us your product, target output and market — we'll come back with an industry-specific solution, not a " +
        "generic quotation.",
      cn: "告诉我们你的产品与产能目标，我们给出行业专属方案",
      alt: "CHANFER 东莞车间设备阵列实景",
    },
    directContact: {
      tag: "TALK TO US",
      h3: "Direct contact",
      cn: "直接联系",
      labels: { email: "Email", tel: "Tel / WeChat", whatsapp: "WhatsApp" },
      note: "One point of contact from enquiry to after-sales · 一个联系人对接到底",
      whatsappAria: "WhatsApp {whatsapp} — opens in a new tab",
    },
    whatToTellUs: {
      tag: "WHAT TO TELL US",
      h3: "Help us understand your project",
      cn: "告诉我们这些信息，回复更快",
      items: [
        "Your product and packaging format",
        "Target output (bottles / packs per hour)",
        "Your target market and compliance needs",
        "Whether you need a single machine or a full line",
      ],
      note: "We'll respond with an industry-specific solution.",
    },
    enquiryForm: { kicker: "Send Your Enquiry", h2: "Help us understand your project", cn: "告诉我们这些信息，回复更快" },
    companies: {
      h3: "Our companies",
      lines: [
        "<b>{dgName}</b> — parent company, manufacturing & R&D base (founded {dgDate}).",
        "<b>{gzName}</b> — subsidiary, international sales & project integration (established {gzDate}).",
      ],
      fine: "Two entities under one brand. Dongguan builds; Guangzhou is your point of contact.",
    },
    // Contact page has no CTA band (zh-content.md §0.1); key retained per frozen contract.
    ctaBand: { h2: "", body: "", cta: "" },
  },
};

const zh: Dictionary = {
  ui: {
    claim: CLAIM_ZH,
    skipLink: "跳转到正文",
    topbar: {
      left: "制造根基始于 {rootsSince} 年 · {patents} 项专利 · {clients} 客户",
      right: "一个责任方",
    },
    nav: {
      brandMain: "CHANFER",
      about: "关于我们",
      industries: "行业方案",
      capabilities: "工艺能力",
      credentials: "资质与合规",
      group: "集团与业务",
      contact: "联系我们",
      cta: "联系工程师",
      industriesList: ["洗护日化", "卡牌潮玩", "制药化工", "酱料 / 高粘度灌装", "饮料灌装", "固态食品"],
      statusLive: "已上线",
      statusPlanned: "即将上线",
      aria: {
        menuOpen: "打开菜单",
        menuClose: "关闭菜单",
        primary: "主导航",
        newTab: "在新标签页打开",
      },
      industryNewTab: "{name}，{domain} —— 在新标签页打开",
    },
    switcher: { en: "EN", zh: "中文", toEn: "切换到英文版", toZh: "切换到中文版" },
    footer: {
      groups: ["集团", "行业方案", "联系我们"],
      links: {
        about: "关于我们",
        group: "集团与业务",
        capabilities: "工艺能力",
        credentials: "资质与合规",
        contact: "联系我们",
      },
      industryNewTab: "{name} —— 在新标签页打开",
      copyright: "© 2026 长发集团 · 东莞市长发智能包装科技有限公司 · 广州长发智能装备有限公司",
      responsibility: RESPONSIBILITY_ZH,
      location: "中国 · 广州 / 东莞",
      whatsappAria: "WhatsApp {whatsapp} —— 在新标签页打开",
    },
    buttons: {
      talkToEngineer: "联系工程师 →",
      visitSite: "访问网站 →",
      backHome: "返回首页 →",
      contactUs: "联系我们 →",
    },
    lightbox: {
      viewCertificate: "查看证书：{alt}",
      close: "关闭",
      dialogLabel: "证书查看器",
    },
    notFound: {
      eyebrow: "404 · 页面未找到",
      h1: "这个页面不存在",
      body: "你访问的页面可能已调整。欢迎从集团首页继续浏览。",
    },
    aria: { keyFigures: "关键数据", coreProcesses: "五大工艺", plannedIndustries: "筹备中的行业站" },
    enquiry: {
      kicker: "发送询盘",
      h2: "这些信息能帮我们更快回复",
      cn: "告诉我们这些信息，回复更快",
      required: "*",
      optional: "（选填）",
      labels: { product: "产品", output: "目标产能", market: "目标市场", scope: "需求范围", note: "备注" },
      placeholders: {
        product: "例如：洗发水瓶，500 ml PET",
        output: "例如：6,000 瓶/小时",
        market: "例如：德国——需要 CE 合规",
        scope: "请选择",
        note: "关于产品或产线，还有什么需要我们了解？",
      },
      options: { singleMachine: "单机", fullLine: "整线" },
      errors: { product: "请填写产品或包装形式。", output: "请填写目标产能，例如每小时瓶数。" },
      submit: "发送询盘 →",
      sending: "正在打开邮件客户端…",
      status: {
        sent: "邮件客户端应已打开并预填询盘内容，请发送给我们工程师。",
        fallback: "没有邮件客户端打开。可复制邮箱地址，或直接电话 / 消息联系我们。",
      },
      fallback: { copied: "复制成功 ✓", copyEmail: "复制 {email}" },
      aria: { whatsapp: "WhatsApp {whatsapp}，在新标签页打开", newTab: "在新的标签页打开" },
    },
  },
  home: {
    eyebrow: "长发集团 · 行业专属包装解决方案",
    h1: CLAIM_ZH,
    h1Line2: "",
    lead: "我们按客户行业的生产方式设计包装整线——从东莞自有基地出发，制造根基始于 2011 年。",
    cn: CLAIM_ZH,
    primaryCta: "联系工程师 →",
    secondaryCta: "了解工艺能力 →",
    heroAlt: "长发东莞车间设备阵列实景",
    stats: [
      { value: "{rootsSince}", label: "制造根基" },
      { value: "{patents}", label: "项专利" },
      { value: "{clients}", label: "全球客户" },
      { value: "{verticals}", label: "覆盖行业" },
    ],
    statement: {
      h2: RESPONSIBILITY_ZH,
      h2Tail: "",
      cn: "东莞制造 · 广州负责销售与项目集成",
      body: "东莞负责制造，广州负责销售与项目集成。两家法律上独立的公司，一个责任方。",
      alt: "长发车间绿白设备阵列实景",
    },
    whoWeAre: {
      kicker: "关于我们",
      h2: "以制造为根基",
      body: "东莞自有工厂、自有工程团队和 {patents} 项专利，支撑我们交付的每一条整线。",
      link: "了解集团架构 →",
      figures: [
        { alt: "长发东莞制造基地外景", num: "01", caption: "集团制造基地 · 东莞", em: "东莞制造基地" },
        { alt: "长发装配与测试车间", num: "02", caption: "装配与测试车间", em: "装配与测试车间" },
      ],
    },
    badges: [
      { title: "制造根基始于 {rootsSince} 年", desc: "东莞自有工厂" },
      { title: "{patents} 项专利", desc: "融入我们交付的每条整线" },
      { title: "{clients} 客户", desc: "服务全球市场" },
      { title: "交钥匙交付", desc: "设计、出厂测试、安装、培训" },
    ],
    howWeWork: { kicker: "工作方式", h2: "不是设备目录，而是行业方案。", body: "我们从客户的产品和生产现场出发。" },
    industries: {
      head: {
        kicker: "服务行业",
        h2: "按行业提供专属方案。",
        body: "每个行业都有自己的生产逻辑，也各有专属方案站。",
      },
      note: "另有 4 个行业站正在筹备中。",
      statusLive: "已上线",
      statusPlanned: "即将上线",
      visit: "访问网站 →",
      industryAlts: {
        "chanferpack.com": "洗护日化包装生产线",
        "chanfercard.com": "卡牌潮玩包装生产线",
      },
    },
    capabilityRail: {
      head: { kicker: "设备能力图谱", h2: "一张能力图谱，覆盖全工艺。", body: "我们按设备做什么来组织，不按品牌。" },
      fact: "5 大工艺 × 6 个行业",
      figure: {
        alt: "长发生产现场的包装设备阵列",
        num: "05",
        caption: "从灌装到检测，整线贯通",
        em: "灌装到检测，整线贯通",
      },
      cta: "查看完整能力图谱 →",
    },
    ctaBand: {
      h2: "聊聊你的产线。",
      body: "告诉我们产品、目标产能和目标市场，我们给出行业专属方案。",
      cta: "联系工程师 →",
    },
  },
  about: {
    hero: {
      eyebrow: "关于我们",
      h1: "以制造为根基，专注行业工艺。",
      lead: "我们从客户行业出发，按工艺设计整线。",
      cn: "以制造为根基的行业解决方案集团",
      alt: "长发东莞制造基地实景",
    },
    position: {
      kicker: "我们的定位",
      h2: CLAIM_ZH,
      p1: "多数设备公司从目录里卖机器。我们从客户的产品、约束和目标市场出发，再按这些条件设计整线。",
      p2: "东莞制造始于 {rootsSince} 年，拥有 {patents} 项专利。从工程设计到售后，单一责任。",
      link: "查看资质与专利 →",
      cn: "长发集团以制造为根基，整合中国制造的优质设备能力，按客户行业重新组合，提供真正适配行业工艺的交钥匙解决方案。",
    },
    entitiesIntro: {
      kicker: "一个集团，两个实体",
      h2: "两家法律上独立的公司，一个品牌。",
      body: "东莞负责制造，广州负责销售与项目集成。制造基地与国际销售公司共用同一品牌、同一个对接人。",
      link: "查看公司完整档案 →",
      figure: { alt: "长发研发、装配与出厂测试车间", num: "02", caption: "研发、装配与出厂测试", em: "研发、装配与出厂测试" },
    },
    commitments: {
      kicker: "我们的坚持",
      h2: "我们的四项承诺",
      steps: [
        { num: "01", title: "行业深度", desc: "真正理解每个行业的工艺，不做泛泛而谈。" },
        { num: "02", title: "工程严谨", desc: "每条整线都执行统一的选型与集成标准。" },
        { num: "03", title: "单一责任", desc: "从询盘到售后，一个责任方对接到底。" },
        { num: "04", title: "长期服务", desc: "全生命周期服务、备件与持续优化。" },
      ],
    },
    ctaBand: { h2: "与懂你行业的伙伴合作。", body: "告诉我们你的产品与生产目标。", cta: "联系工程师 →" },
  },
  capabilities: {
    hero: {
      eyebrow: "设备能力图谱",
      h1: "一张能力图谱，覆盖全工艺。",
      lead: "我们按设备做什么来组织，不按品牌，并为每个工艺设定统一标准。",
      cn: "按工艺能力组织设备，而非按品牌",
      alt: "长发车间设备细节实景",
    },
    wideFigure: {
      alt: "长发生产现场的不锈钢输送线与包装设备",
      num: "01",
      caption: "全工艺段统一选型标准",
      em: "全工艺段统一选型标准",
    },
    qualification: {
      kicker: "设备如何选型",
      h2: "选型是一门工程。",
      body: "我们不从目录转卖设备。每台设备都按客户工艺选型，并执行集团标准。",
      steps: [
        { num: "01", title: "稳定性测试", desc: "设备进入供应网络前，完成连续运行测试与故障率数据记录。" },
        { num: "02", title: "合规核验", desc: "按客户目标市场核对 CE、FDA、EHEDG 与 GMP 要求。" },
        { num: "03", title: "出厂测试标准", desc: "发货前明确验收标准与测试流程。" },
        { num: "04", title: "售后保障", desc: "备件响应、远程诊断与现场服务。" },
      ],
      link: "查看公司自有证书 →",
    },
    ctaCard: {
      h4: "还有其他需求？",
      body: "告诉我们产品与工艺约束。我们在集团供应网络内选型与资质审核，并对整线负责。",
      cta: "联系工程师 →",
    },
    ctaBand: { h2: "一起设计你的产线。", body: "我们按客户行业匹配合适的工艺与设备。", cta: "联系工程师 →" },
  },
  credentials: {
    hero: {
      eyebrow: "资质与合规",
      h1: "整线背后的资质。",
      lead: "以下资质均属于东莞制造公司——也就是为你建线的团队。",
      cn: "资质与工程团队 · 制造根基始于 2011 年",
      alt: "长发车间设备阵列实景",
    },
    certWall: {
      kicker: "资质与合规",
      h2: "四项值得核验的证明。",
      holder: "资质权利人：东莞市长发智能包装科技有限公司 · 母公司/工厂",
      num: "04",
      kickerLabel: "查看证书",
    },
    statement: "以下每项资质均由东莞母公司持有。",
    engineeringTeam: {
      kicker: "工程团队",
      h2: "为你做线的人。",
      body:
        "工程师在东莞自有工厂工作。制造根基始于 {rootsSince} 年，15 年专注包装整线。" +
        "发货前完成选型、装配与测试。从工艺设计到出厂测试，同一个工程团队跟进你的项目。",
      cn: "从设计到出厂测试，东莞工程团队负责",
      figure: {
        alt: "长发工程师在东莞工厂装配与测试包装整线",
        num: "03",
        caption: "东莞工程团队装配与测试",
        em: "东莞工程团队装配与测试",
      },
    },
    inTheField: {
      kicker: "设备现场",
      h2: "为持续运行而造，不只是为发货。",
      body: "整线可承受长时间连续生产。按你的产能目标选型，安装在你的现场。调试完成后，服务继续。",
      cn: "设备在客户产线持续运行 · 不点名客户",
      alt: "长发包装机械在生产线运行",
      h3: "一条长期陪你运行的整线。",
      lead: "按你的产能选型，安装在你的现场，调试后继续提供支持。",
      link: "了解工程团队的工作方式 →",
    },
    ctaBand: {
      h2: "和建线的团队聊聊。",
      body: "告诉我们产品与目标产能，我们给出行业专属方案。",
      cta: "联系工程师 →",
      cn: "把产品和产能目标告诉我们，工程师回复方案",
    },
  },
  group: {
    hero: {
      eyebrow: "我们的集团",
      h1: "一个集团，两家公司，覆盖 6 个行业。",
      lead: "一个品牌，贯穿制造、销售与 6 个行业领域。",
      cn: "一个集团，两个实体，覆盖 6 个行业",
      alt: "长发车间设备阵列实景",
    },
    companies: {
      kicker: "公司实体",
      h2: "两个实体，一个责任集团。",
      tags: ["母公司 · 制造", "子公司 · 国际销售"],
      note: "两个实体，一个品牌，一个对接人。",
      structure: {
        alt: "长发集团架构图：东莞母公司、广州子公司及其背后的专业制造网络",
        num: "02",
        caption: "双实体 · 制造协作网络",
        em: "双实体 · 制造协作网络",
      },
    },
    industrySites: {
      kicker: "行业方案站",
      h2: "为每个行业建专属网站。",
      body: "每个站点都用所在行业的语言交流，同属一个集团。",
      wideFigure: {
        alt: "按行业配置的长发包装整线",
        num: "03",
        caption: "按行业重组工艺路径",
        em: "按行业重组工艺路径",
      },
      statusLive: "已上线",
      statusPlanned: "即将上线",
      statusPlannedTag: "即将上线",
      visit: "访问网站 →",
      industryAlts: {
        "chanferpack.com": "洗护日化包装生产线",
        "chanfercard.com": "卡牌潮玩包装生产线",
        "chanferpharma.com": "制药化工包装生产线",
        "chanfersauce.com": "酱料灌装生产线",
        "chanferbeverage.com": "饮料灌装生产线",
        "chanferfood.com": "固态食品包装生产线",
      },
    },
    ctaBand: { h2: "不确定哪套方案适合你？", body: "描述你的产品，我们帮你对接合适的团队。", cta: "联系工程师 →" },
  },
  contact: {
    hero: {
      eyebrow: "联系我们",
      h1: "聊聊你的产线。",
      lead: "告诉我们产品、目标产能与目标市场——我们给出行业专属方案，而不是通用报价。",
      cn: "告诉我们你的产品与产能目标，我们给出行业专属方案",
      alt: "长发东莞车间设备阵列实景",
    },
    directContact: {
      tag: "联系我们",
      h3: "直接联系",
      cn: "直接联系",
      labels: { email: "邮箱", tel: "电话 / 微信", whatsapp: "WhatsApp" },
      note: "从询盘到售后，一个联系人对接到底",
      whatsappAria: "WhatsApp {whatsapp}，在新标签页打开",
    },
    whatToTellUs: {
      tag: "需要告诉我们",
      h3: "这些信息能帮我们更快回复",
      cn: "告诉我们这些信息，回复更快",
      items: ["产品与包装形式", "目标产能（瓶/包每小时）", "目标市场与合规要求", "单机还是整线"],
      note: "我们会给出行业专属方案。",
    },
    enquiryForm: { kicker: "发送询盘", h2: "这些信息能帮我们更快回复", cn: "告诉我们这些信息，回复更快" },
    companies: {
      h3: "我们的公司",
      // zh-content.md §8 order: Guangzhou subsidiary first, Dongguan parent second.
      lines: [
        "<b>广州长发智能装备有限公司</b> —— 子公司，国际销售与项目集成（成立于 {gzDate}）。",
        "<b>东莞市长发智能包装科技有限公司</b> —— 母公司，制造与研发基地（成立于 {dgDate}）。",
      ],
      fine: "两个实体，一个品牌。东莞负责制造，广州是你的对接方。",
    },
    ctaBand: { h2: "", body: "", cta: "" },
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
