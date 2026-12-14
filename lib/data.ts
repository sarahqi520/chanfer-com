// CHANFER Group — central data layer
// All external-facing facts follow the authoritative entity baseline.
// To add a new industry site, add one entry to `industries` and one to `solutionSites`.

export const GROUP = {
  name: "CHANFER Group",
  claim: "We don't just sell machines. We understand your industry.",
  claimCn: "我们不只卖设备，我们懂你的行业。",
  rootsSince: "2011",
  patents: "100+",
  clients: "1,000+",
  email: "sarah@gzchanfer.com",
  tel: "+86 130 6098 5132",
  telHref: "+8613060985132",
  whatsapp: "+86 187 1891 6678",
};

export type Entity = {
  tag: string;
  name: string;
  nameCn: string;
  desc: string;
  meta: string;
  sub?: boolean;
  // Schema-safe dates. Only the two legal entities carry a foundingDate;
  // CHANFER Group itself deliberately has none.
  foundingDate: string;
  dateLabel: string;
};

export const entities: Entity[] = [
  {
    tag: "PARENT COMPANY · MANUFACTURING",
    name: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
    nameCn: "东莞市长发智能包装科技有限公司 · 母公司",
    desc: "The group's manufacturing and R&D foundation — in-house engineering, production capacity and the patent portfolio behind every solution we deliver.",
    meta: "Founded 2011 · 100+ patents · 制造与研发基地",
    foundingDate: "2011-01-21",
    dateLabel: "Founded 2011-01-21 · 制造与研发基地",
  },
  {
    tag: "SUBSIDIARY · INTERNATIONAL SALES",
    name: "Guangzhou Chanfer Intelligent Equipment Co., Ltd",
    nameCn: "广州长发智能装备有限公司 · 子公司",
    desc: "Responsible for international sales and turnkey project integration — your single point of contact from first enquiry through commissioning and after-sales.",
    meta: "Established 2025 · 国际销售与项目集成",
    sub: true,
    foundingDate: "2025-04-30",
    dateLabel: "Established 2025-04-30 · 国际销售与项目集成",
  },
];

export type Industry = {
  title: string;
  cn: string;
  desc: string;
  keywords: string;
  domain: string;
  url?: string;
  live: boolean;
  // Decorative card image; mapping follows content-plan.md §3.2.
  photo: string;
};

export const industries: Industry[] = [
  {
    title: "Home & Personal Care",
    cn: "洗护日化",
    desc: "Turnkey lines for detergent, shampoo, fabric softener and dishwashing liquid — bottle, pouch and drum formats.",
    keywords: "detergent production line · shampoo filling line · liquid packaging",
    domain: "chanferpack.com",
    url: "https://www.chanferpack.com/",
    live: true,
    photo: "/images/industry-personalcare.webp",
  },
  {
    title: "Cards & Board Games",
    cn: "卡牌潮玩",
    desc: "Automated packaging for trading cards, game cards and collectibles — wrapping, collating and boxing.",
    keywords: "card packaging machine · trading card wrapping · board game packaging",
    domain: "chanfercard.com",
    url: "https://chanfercard.com/",
    live: true,
    photo: "/images/industry-cards.webp",
  },
  {
    title: "Pharmaceutical",
    cn: "制药化工",
    desc: "GMP-oriented filling and packaging lines with validation documentation and containment considerations.",
    keywords: "pharmaceutical packaging line · GMP filling · vial packaging",
    domain: "chanferpharma.com",
    live: false,
    photo: "/images/industry-pharma.webp",
  },
  {
    title: "Sauces & Pastes",
    cn: "酱料 / 高粘度灌装",
    desc: "High-viscosity and particulate filling lines for sauces, ketchup, chilli paste and jam.",
    keywords: "sauce filling machine · paste filling line · viscous filling",
    domain: "chanfersauce.com",
    live: false,
    photo: "/images/industry-sauce.webp",
  },
  {
    title: "Beverages",
    cn: "饮料灌装",
    desc: "Low-viscosity and carbonated filling lines for bottled water, juice, tea and soft drinks.",
    keywords: "beverage filling machine · bottled water line · carbonated filling",
    domain: "chanferbeverage.com",
    live: false,
    photo: "/images/industry-beverage.webp",
  },
  {
    title: "Solid Food",
    cn: "固态食品",
    desc: "Snack, confectionery, tray-sealing and cartoning lines for solid food products.",
    keywords: "food packaging line · snack packaging · tray sealing",
    domain: "chanferfood.com",
    live: false,
    photo: "/images/industry-food.webp",
  },
];

export type Capability = {
  icon: string;
  name: string;
  cn: string;
  items: string[];
  note: string;
};

export const capabilities: Capability[] = [
  {
    icon: "◉",
    name: "Filling",
    cn: "灌装",
    items: ["Liquid", "High-viscosity", "Powder", "Granule"],
    note: "",
  },
  {
    icon: "◎",
    name: "Capping",
    cn: "锁盖",
    items: ["Screw", "Press", "Crimp"],
    note: "",
  },
  {
    icon: "▣",
    name: "Labelling",
    cn: "贴标",
    items: ["Sticker", "Hot-melt", "Sleeve"],
    note: "",
  },
  {
    icon: "▤",
    name: "End of line",
    cn: "后段包装",
    items: ["Cartoning", "Casing", "Palletising"],
    note: "",
  },
  {
    icon: "◈",
    name: "Inspection",
    cn: "检测",
    items: ["Vision", "Metal detect", "Checkweigh"],
    note: "",
  },
];

export type CapabilityDetail = {
  icon: string;
  name: string;
  cn: string;
  items: string[];
  note: string;
};

export const capabilityDetails: CapabilityDetail[] = [
  {
    icon: "◉",
    name: "Filling",
    cn: "灌装",
    items: [
      "Liquid filling — low viscosity, free-flowing products",
      "High-viscosity filling — creams, pastes, sauces with particulates",
      "Powder filling — free-flow and cohesive powders",
      "Granule filling — solids, snacks, capsules",
    ],
    note: "Selected by viscosity, container and accuracy →",
  },
  {
    icon: "◎",
    name: "Capping & Closing",
    cn: "锁盖",
    items: [
      "Screw capping — plastic and metal caps",
      "Press-fit closing — push-on and snap caps",
      "Crimping — metal seals and ampoules",
      "Torque control and verification",
    ],
    note: "Selected by closure type and line speed →",
  },
  {
    icon: "▣",
    name: "Labelling",
    cn: "贴标",
    items: [
      "Self-adhesive labels — front, back, wrap-around",
      "Hot-melt glue labelling — high-speed lines",
      "Sleeve labelling — full-body shrink sleeves",
      "Print & apply, barcode verification",
    ],
    note: "Selected by label format and substrate →",
  },
  {
    icon: "▤",
    name: "End of Line",
    cn: "后段包装",
    items: [
      "Cartoning — tuck, glue, display boxes",
      "Casing — wrap-around and drop-in cartons",
      "Shrink wrapping and flow wrapping",
      "Palletising and stretch wrapping",
    ],
    note: "Selected by pack format and throughput →",
  },
  {
    icon: "◈",
    name: "Inspection",
    cn: "检测",
    items: [
      "Machine vision — label, fill level, defects",
      "Metal detection — product safety",
      "Checkweighing — weight compliance",
      "Coding and traceability — inkjet, laser",
    ],
    note: "Selected by compliance and risk profile →",
  },
];

export const howWeWork = [
  {
    num: "01",
    title: "Understand your process",
    desc: "Product characteristics, throughput targets, compliance requirements and factory constraints.",
    cn: "从产品与工艺出发",
  },
  {
    num: "02",
    title: "Engineer the line",
    desc: "Process design and equipment selection tailored to the way your industry actually produces.",
    cn: "按行业设计工艺路径与选型",
  },
  {
    num: "03",
    title: "Deliver turnkey",
    desc: "FAT, installation, commissioning and training — one team, single-point responsibility.",
    cn: "交钥匙工程交付",
  },
  {
    num: "04",
    title: "Stay with you",
    desc: "Lifecycle support, spare parts, remote diagnostics and continuous optimisation.",
    cn: "全生命周期服务",
  },
];

// Home page trust strip — compressed from whyUs to 4 scannable badges
// (content-plan.md §2.1, block 3). No cards, no extra claims.
export const trustBadges = [
  { num: "01", title: `Manufacturing since ${GROUP.rootsSince}`, desc: "Our own factory in Dongguan." },
  { num: "02", title: `${GROUP.patents} patents`, desc: "Built into every line we deliver." },
  { num: "03", title: `${GROUP.clients} clients`, desc: "Served across international markets." },
  { num: "04", title: "Turnkey delivery", desc: "Design, FAT, install, train." },
];

export const whyUs = [
  { b: "Real manufacturing base", d: "in-house engineering in Dongguan since 2011, backed by 100+ patents.", cn: "真实制造根基，非贸易公司" },
  { b: "Industry expertise", d: "solutions built around your process, not a generic equipment list.", cn: "懂行业工艺，不只卖设备" },
  { b: "Qualified supply network", d: "every machine specified and quality-controlled to group standards.", cn: "集团供应链筛选与质控" },
  { b: "One accountable partner", d: "single contract, single point of responsibility from engineering to after-sales.", cn: "单一合同与责任主体" },
  { b: "Turnkey delivery", d: "process design, FAT, installation, commissioning and training.", cn: "交钥匙工程交付" },
  { b: "Global experience", d: "1,000+ clients served across international markets.", cn: "1000+ 全球客户" },
];

// /credentials/ — verifiable credentials held by the Dongguan manufacturing entity.
// Fields follow credentials-spec.md §6.3. Certificate numbers stay in the scan pixels
// only; the visible caption carries the certificate name + Chinese, never a number.
export type Certification = {
  id: string;
  name: string;
  cn: string;
  holder: string;
  image: string;
  caption: string;
  alt: string;
};

export const certifications: Certification[] = [
  {
    id: "high-tech-enterprise",
    name: "High-Tech Enterprise",
    cn: "高新技术企业",
    holder: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
    image: "/images/credential-hightech.webp",
    caption: "High-Tech Enterprise · 高新技术企业",
    alt: "High-Tech Enterprise certificate, Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
  },
  {
    id: "iso-9001",
    name: "ISO 9001:2015",
    cn: "管理体系认证",
    holder: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
    image: "/images/credential-iso-cn.webp",
    caption: "ISO 9001:2015 · 管理体系认证",
    alt: "ISO 9001:2015 management system certificate, Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
  },
  {
    id: "ce",
    name: "CE Conformity",
    cn: "CE 符合性",
    holder: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
    image: "/images/credential-ce.webp",
    caption: "CE Conformity · CE 符合性",
    alt: "CE conformity certificate for packing machines, Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
  },
  {
    id: "patents",
    name: `${GROUP.patents} Patents`,
    cn: "自主专利",
    holder: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
    image: "/images/credential-patent.webp",
    caption: `${GROUP.patents} Patents · 自主专利`,
    alt: "Representative utility model patent certificate, Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
  },
];
