// CHANFER Group — Chinese mirror of the data-driven arrays in lib/data.ts.
// Keyed by the stable identifiers used there (domain / name / num / b / id).
// No phone numbers, emails, certificate numbers, image paths or founding dates are
// duplicated here: those stay in lib/data.ts and are filled by views via fill().

import {
  capabilities,
  capabilityDetails,
  certifications,
  entities,
  howWeWork,
  industries,
  trustBadges,
  whyUs,
} from "@/lib/data";

export const zhData = {
  industries: {
    "chanferpack.com": {
      title: "洗护日化",
      cn: "洗护日化",
      desc: "为洗衣液、洗发水、柔顺剂和洗洁精提供交钥匙整线，覆盖瓶装、袋装与桶装形式。",
    },
    "chanfercard.com": {
      title: "卡牌潮玩",
      cn: "卡牌潮玩",
      desc: "为集换式卡牌、游戏卡与收藏品提供自动化包装，涵盖裹包、配页与装盒。",
    },
    "chanferpharma.com": {
      title: "制药化工",
      cn: "制药化工",
      desc: "面向 GMP 的灌装与包装线，提供验证文件与隔离防护方案。",
    },
    "chanfersauce.com": {
      title: "酱料 / 高粘度灌装",
      cn: "酱料 / 高粘度灌装",
      desc: "面向酱料、番茄酱、辣椒酱和果酱的高粘度与含颗粒灌装线。",
    },
    "chanferbeverage.com": {
      title: "饮料灌装",
      cn: "饮料灌装",
      desc: "面向瓶装水、果汁、茶饮料与碳酸饮料的低粘度及含气灌装线。",
    },
    "chanferfood.com": {
      title: "固态食品",
      cn: "固态食品",
      desc: "面向零食、糖果、托盘封口与装盒的固态食品包装线。",
    },
  },

  // Source lengths differ by entry on purpose (i18n-spec.md §6.3 #10):
  // Filling = 4 items; Capping / Labelling / End of line / Inspection = 3 items.
  capabilities: {
    Filling: { name: "灌装", cn: "灌装", items: ["液体", "高粘度", "粉剂", "颗粒"] },
    Capping: { name: "锁盖", cn: "锁盖", items: ["旋盖", "压盖", "轧盖"] },
    Labelling: { name: "贴标", cn: "贴标", items: ["不干胶", "热熔胶", "套标"] },
    "End of line": { name: "后段包装", cn: "后段包装", items: ["装盒", "装箱", "码垛"] },
    Inspection: { name: "检测", cn: "检测", items: ["视觉检测", "金属检测", "重量检测"] },
  },

  // capabilityDetails: five processes, four detailed bullets each.
  capabilityDetails: {
    Filling: {
      name: "灌装",
      cn: "灌装",
      items: [
        "液体灌装——低粘度、易流动产品",
        "高粘度灌装——膏体、酱料及含颗粒产品",
        "粉剂灌装——流动性粉与易结块粉",
        "颗粒灌装——固体、零食、胶囊",
      ],
      note: "按粘度、容器与精度选型 →",
    },
    "Capping & Closing": {
      name: "锁盖",
      cn: "锁盖",
      items: ["旋盖——塑料盖与金属盖", "压盖——按压式与卡扣盖", "轧盖——金属封口与安瓿瓶", "扭矩控制与验证"],
      note: "按封口形式与线速选型 →",
    },
    Labelling: {
      name: "贴标",
      cn: "贴标",
      items: ["不干胶标签——正面、背面、环贴", "热熔胶贴标——高速生产线", "套标——全身热缩套标", "打印贴标与条码校验"],
      note: "按标签形式与基材选型 →",
    },
    "End of Line": {
      name: "后段包装",
      cn: "后段包装",
      items: ["装盒——插舌盒、胶盒、展示盒", "装箱——裹包式与落入式纸箱", "收缩包装与枕式包装", "码垛与缠绕膜包装"],
      note: "按包装形式与产能选型 →",
    },
    Inspection: {
      name: "检测",
      cn: "检测",
      items: ["机器视觉——标签、液位与缺陷检测", "金属检测——产品安全", "重量检测——重量合规", "喷码与追溯——喷墨、激光"],
      note: "按合规要求与风险等级选型 →",
    },
  },

  howWeWork: {
    "01": { title: "从产品与工艺出发", desc: "产品特性、产能目标、合规要求与工厂现场条件。", cn: "从产品与工艺出发" },
    "02": {
      title: "按行业设计工艺路径与选型",
      desc: "依据客户行业实际生产方式，完成工艺设计与设备选型。",
      cn: "按行业设计工艺路径与选型",
    },
    "03": { title: "交钥匙工程交付", desc: "出厂测试、安装、调试与培训，一个团队、单一责任。", cn: "交钥匙工程交付" },
    "04": { title: "全生命周期服务", desc: "备件供应、远程诊断与持续优化。", cn: "全生命周期服务" },
  },

  trustBadges: {
    "01": { title: "制造根基始于 {rootsSince} 年", desc: "东莞自有工厂" },
    "02": { title: "{patents} 项专利", desc: "融入我们交付的每条整线" },
    "03": { title: "{clients} 客户", desc: "服务全球市场" },
    "04": { title: "交钥匙交付", desc: "设计、出厂测试、安装、培训" },
  },

  whyUs: {
    "Real manufacturing base": {
      b: "真实制造根基，非贸易公司",
      d: "东莞自有工程能力，制造根基始于 2011 年，拥有 100+ 项专利。",
      cn: "真实制造根基，非贸易公司",
    },
    "Industry expertise": {
      b: "懂行业工艺",
      d: "按客户工艺设计方案，不堆砌通用设备清单。",
      cn: "懂行业工艺，不只卖设备",
    },
    "Qualified supply network": {
      b: "集团供应链筛选与质控",
      d: "每台设备都按集团标准选型与质检。",
      cn: "集团供应链筛选与质控",
    },
    "One accountable partner": {
      b: "单一责任主体",
      d: "单一合同，从设计到售后一个责任方。",
      cn: "单一合同与责任主体",
    },
    "Turnkey delivery": {
      b: "交钥匙交付",
      d: "工艺设计、出厂测试、安装、调试与培训。",
      cn: "交钥匙工程交付",
    },
    "Global experience": {
      b: "全球经验",
      d: "服务 1,000+ 客户，覆盖国际市场。",
      cn: "1,000+ 全球客户",
    },
  },

  certifications: {
    "high-tech-enterprise": {
      name: "高新技术企业",
      cn: "高新技术企业",
      caption: "高新技术企业",
      alt: "高新技术企业证书，权利人为东莞市长发智能包装科技有限公司",
    },
    "iso-9001": {
      name: "ISO 9001:2015",
      cn: "管理体系认证",
      caption: "ISO 9001:2015 · 管理体系认证",
      alt: "ISO 9001:2015 管理体系认证证书（中文版），权利人为东莞市长发智能包装科技有限公司",
    },
    ce: {
      name: "CE 符合性",
      cn: "CE 符合性",
      caption: "CE 符合性",
      alt: "包装机械 CE 符合性证书，权利人为东莞市长发智能包装科技有限公司",
    },
    patents: {
      name: "100+ 项专利",
      cn: "自主专利",
      caption: "100+ 项专利 · 自主专利",
      alt: "实用新型专利证书，权利人为东莞市长发智能包装科技有限公司",
    },
  },

  entities: {
    "Dongguan Chanfer Intelligent Packing Technology Co., Ltd": {
      nameCn: "东莞市长发智能包装科技有限公司",
      cn: "母公司",
      desc: "集团的制造与研发根基——自有工程能力、生产能力以及支撑每项方案交付的专利组合。",
      meta: "创立于 {rootsSince} 年 · {patents} 项专利 · 制造与研发基地",
      dateLabel: "成立于 {foundingDate} · 制造与研发基地",
    },
    "Guangzhou Chanfer Intelligent Equipment Co., Ltd": {
      nameCn: "广州长发智能装备有限公司",
      cn: "子公司",
      desc: "负责国际销售与交钥匙项目集成——从首次询盘到调试与售后，由我们单点对接。",
      meta: "成立于 2025 年 · 国际销售与项目集成",
      dateLabel: "成立于 {foundingDate} · 国际销售与项目集成",
    },
  },
} as const;

// Build-time guard (i18n-spec.md §6.3 #10): key sets and array lengths must match
// lib/data.ts exactly. Called from the Chinese root layout, so a missing or extra
// key fails the static export instead of silently shipping an empty label.
export function verifyZhData(): void {
  const sameKeys = (label: string, keys: readonly string[], mirror: object) => {
    const mirrored = Object.keys(mirror);
    const missing = keys.filter((key) => !mirrored.includes(key));
    const extra = mirrored.filter((key) => !keys.includes(key));
    if (missing.length || extra.length) {
      throw new Error(
        `[i18n] zhData.${label} mismatch — missing: ${missing.join(", ") || "none"}; extra: ${extra.join(", ") || "none"}`,
      );
    }
  };
  const sameLengths = (label: string, source: { name: string; items: string[] }[], mirror: Record<string, { items: readonly string[] }>) => {
    for (const item of source) {
      const expected = item.items.length;
      const actual = mirror[item.name]?.items.length;
      if (actual !== expected) {
        throw new Error(`[i18n] zhData.${label}["${item.name}"] has ${actual} items, expected ${expected}`);
      }
    }
  };

  sameKeys("industries", industries.map((i) => i.domain), zhData.industries);
  sameKeys("capabilities", capabilities.map((c) => c.name), zhData.capabilities);
  sameKeys("capabilityDetails", capabilityDetails.map((c) => c.name), zhData.capabilityDetails);
  sameKeys("howWeWork", howWeWork.map((s) => s.num), zhData.howWeWork);
  sameKeys("trustBadges", trustBadges.map((b) => b.num), zhData.trustBadges);
  sameKeys("whyUs", whyUs.map((w) => w.b), zhData.whyUs);
  sameKeys("certifications", certifications.map((c) => c.id), zhData.certifications);
  sameKeys("entities", entities.map((e) => e.name), zhData.entities);
  sameLengths("capabilities", capabilities, zhData.capabilities);
  sameLengths("capabilityDetails", capabilityDetails, zhData.capabilityDetails);
}
