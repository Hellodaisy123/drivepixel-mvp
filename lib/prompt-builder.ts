import type { BrandDesignLanguage } from "@/data/brands";
import type { PromptTemplate } from "@/data/templates";

export type StructuredPromptResult = {
  taskType: string;
  brand: string;
  carModel: string;
  materialType: string;
  targetChannel: string;
  coreSellingPoints: string[];
  brandTone: string;
  visualDirection: string;
  copyDirection: string;
  complianceRules: string[];
  finalPrompt: string;
};

const fallbackComplianceRules = [
  "不得使用绝对化承诺，如最低价、稳赚、百分百通过审批",
  "金融方案需提示以门店实际审批和合同为准",
  "车况、里程、年款、价格等信息需与真实车源一致",
  "避免制造紧迫恐慌，限时活动需给出明确有效期"
];

export function buildPromptResult(params: {
  input: string;
  brand?: BrandDesignLanguage | null;
  template?: PromptTemplate | null;
}): StructuredPromptResult {
  const cleanInput = params.input.trim();
  const templateSchema = params.template?.structured_prompt_schema;
  const activeBrand = params.brand?.brand_name ?? "未选择";
  const carModel = detectCarModel(cleanInput, activeBrand);
  const materialType = inferMaterialType(cleanInput, params.template);
  const taskType = templateSchema?.task_type ?? `生成${materialType}提示词`;
  const targetChannel = inferTargetChannel(cleanInput, templateSchema?.target_channel);
  const coreSellingPoints = inferSellingPoints(cleanInput, templateSchema?.selling_points);
  const brandTone = params.brand ? params.brand.tone_keywords.join(" / ") : "未选择品牌语言库，暂不叠加品牌专属调性";
  const visualDirection = params.brand
    ? [
        params.brand.visual_style,
        `推荐色彩：${params.brand.color_palette.join("、")}`,
        `版式偏好：${params.brand.layout_preference}`,
        `图像风格：${params.brand.image_style}`
      ].join("；")
    : "使用二手车营销物料通用视觉：清晰车图、突出权益信息、保持价格和车况信息可读。";
  const copyDirection = params.brand
    ? `${params.brand.copy_style}。主标题要短，副标题补充车况、权益与到店行动。`
    : "使用中性运营文案，先突出车型、车况、价格权益和到店转化；选择品牌后再追加品牌专属文案风格。";
  const finalPrompt = composeFinalPrompt({
    originalInput: cleanInput || "请基于所选模板生成二手车营销物料方案",
    taskType,
    brand: activeBrand,
    carModel,
    materialType,
    targetChannel,
    coreSellingPoints,
    brandTone,
    visualDirection,
    copyDirection,
    complianceRules: fallbackComplianceRules,
    template: params.template
  });

  return {
    taskType,
    brand: activeBrand,
    carModel,
    materialType,
    targetChannel,
    coreSellingPoints,
    brandTone,
    visualDirection,
    copyDirection,
    complianceRules: fallbackComplianceRules,
    finalPrompt
  };
}

const knownBrands = ["比亚迪", "问界", "奔驰", "宝马", "理想"];

function detectCarModel(input: string, selectedBrand: string): string {
  const sourceBrand = selectedBrand !== "未选择" ? selectedBrand : knownBrands.find((brand) => input.includes(brand));
  const brandIndex = sourceBrand ? input.indexOf(sourceBrand) : -1;
  if (sourceBrand && brandIndex >= 0) {
    const afterBrand = input.slice(brandIndex + sourceBrand.length).trim();
    const stopWords = ["二手车", "促销", "海报", "展示", "低首付", "金融", "品牌调性", "库存", "节日", "清仓", "，", ",", "。"];
    const stopIndex = stopWords
      .map((word) => afterBrand.indexOf(word))
      .filter((index) => index >= 0)
      .sort((a, b) => a - b)[0];
    const candidate = (stopIndex === undefined ? afterBrand : afterBrand.slice(0, stopIndex)).trim();
    const looksLikeModel = /[A-Za-z0-9]|级|系|宋|秦|汉|唐|海豹|海豚/.test(candidate);
    if (candidate && candidate.length <= 12 && looksLikeModel) {
      return `${sourceBrand} ${candidate}`.replace(/\s+/g, " ");
    }
  }

  const genericMatch = input.match(/([A-Za-z0-9]{1,4}\s?级|[A-Za-z]\d{1,2}|L\d{1,2}|3 系|5 系|C 级|E 级|宋|秦|汉|唐|海豹|M\d|X\d)/);
  return genericMatch?.[0] ? genericMatch[0] : "待补充具体车型";
}

function inferMaterialType(input: string, template?: PromptTemplate | null): string {
  if (template?.structured_prompt_schema.material_type) {
    return template.structured_prompt_schema.material_type;
  }

  if (input.includes("长图")) return "营销长图";
  if (input.includes("抖音")) return "抖音封面";
  if (input.includes("小红书")) return "小红书封面";
  if (input.includes("局部") || input.includes("修改")) return "局部修改方案";
  return "二手车营销海报";
}

function inferTargetChannel(input: string, fallback?: string): string {
  const channels = ["朋友圈", "小红书", "抖音", "社群", "门店", "展架"].filter((channel) =>
    input.includes(channel)
  );
  return channels.length > 0 ? channels.join("、") : fallback ?? "朋友圈、小红书、门店海报屏";
}

function inferSellingPoints(input: string, fallback?: string): string[] {
  const candidates = [
    "精品车况",
    "低首付",
    "价格下探",
    "原版原漆",
    "低里程",
    "置换补贴",
    "智能座舱",
    "家庭舒适",
    "透明车源",
    "限时到店礼",
    "金融方案"
  ];
  const detected = candidates.filter((item) => input.includes(item));
  if (detected.length > 0) return detected;
  if (fallback) return fallback.split(/[、,，]/).map((item) => item.trim()).filter(Boolean);
  return ["真实车况", "价格透明", "到店转化"];
}

function composeFinalPrompt(params: {
  originalInput: string;
  taskType: string;
  brand: string;
  carModel: string;
  materialType: string;
  targetChannel: string;
  coreSellingPoints: string[];
  brandTone: string;
  visualDirection: string;
  copyDirection: string;
  complianceRules: string[];
  template?: PromptTemplate | null;
}) {
  const requiredFields = params.template?.required_fields.join("、") ?? "品牌、车型、车况、价格、核心权益";
  const optionalFields = params.template?.optional_fields.join("、") ?? "里程、年款、门店、活动时间";

  return [
    `你是一名二手车营销物料设计 Agent，请根据以下需求生成高质量设计方案与可执行画面提示词。`,
    ``,
    `原始需求：${params.originalInput}`,
    `任务类型：${params.taskType}`,
    `品牌：${params.brand}`,
    `车型：${params.carModel}`,
    `物料类型：${params.materialType}`,
    `目标渠道：${params.targetChannel}`,
    `核心卖点：${params.coreSellingPoints.join("、")}`,
    ``,
    `品牌调性：${params.brandTone}`,
    `视觉方向：${params.visualDirection}`,
    `文案方向：${params.copyDirection}`,
    ``,
    `必须补齐字段：${requiredFields}`,
    `可选补充字段：${optionalFields}`,
    ``,
    `请输出：`,
    `1. 主标题 3 个备选`,
    `2. 副标题和利益点文案`,
    `3. 画面构图与信息层级`,
    `4. 色彩、字体、图片风格建议`,
    `5. 可直接用于 AI 图像生成的中文 Prompt`,
    ``,
    `合规约束：${params.complianceRules.join("；")}。`
  ].join("\n");
}
