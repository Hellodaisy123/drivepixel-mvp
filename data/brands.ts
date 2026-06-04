export type BrandDesignLanguage = {
  brand_name: string;
  tone_keywords: string[];
  visual_style: string;
  color_palette: string[];
  layout_preference: string;
  image_style: string;
  copy_style: string;
  do: string[];
  dont: string[];
};

export const brands: BrandDesignLanguage[] = [
  {
    brand_name: "比亚迪",
    tone_keywords: ["科技普惠", "新能源", "可靠", "国民信赖"],
    visual_style: "明亮科技感，强调电动化、智能化和家庭使用场景",
    color_palette: ["深海蓝", "科技银", "纯白", "能量红"],
    layout_preference: "大车图居中，卖点模块横向排列，价格与权益信息清晰外露",
    image_style: "自然光城市道路、充电场景、家庭出行氛围",
    copy_style: "直接、实惠、可信，突出保值、续航、低用车成本",
    do: ["强调新能源优势", "突出真实车况与质保", "用清晰数字呈现金融权益"],
    dont: ["避免过度豪华化", "避免夸张续航承诺", "避免弱化价格透明度"]
  },
  {
    brand_name: "问界",
    tone_keywords: ["智慧豪华", "家庭科技", "高端新能源", "安心"],
    visual_style: "高级科技生活方式，偏沉稳、高净值家庭决策场景",
    color_palette: ["曜石黑", "香槟金", "雾灰", "皓月白"],
    layout_preference: "留白充足，车图与智能座舱细节并重，信息分层克制",
    image_style: "高端社区、城市夜景、智能座舱、家庭出行",
    copy_style: "温和自信，强调智能座舱、舒适空间和家庭安全",
    do: ["突出智能化体验", "强调家庭舒适与安全", "保持高级克制的视觉语气"],
    dont: ["避免低价甩卖感", "避免密集促销标签", "避免过度炫技"]
  },
  {
    brand_name: "奔驰",
    tone_keywords: ["豪华", "经典", "质感", "尊贵"],
    visual_style: "经典豪华与精致商业气质，重视材质、光影和品牌符号",
    color_palette: ["曜石黑", "星辉银", "珍珠白", "勃艮第红"],
    layout_preference: "大面积留白，车图占主视觉，标题简短有力量",
    image_style: "低角度车身光影、商务街区、精致内饰特写",
    copy_style: "高级、简练、克制，突出精品车况与身份感",
    do: ["强调认证车况", "用高级光影呈现漆面质感", "突出里程、年款、配置"],
    dont: ["避免廉价促销感", "避免花哨贴纸", "避免过多口号堆砌"]
  },
  {
    brand_name: "宝马",
    tone_keywords: ["运动", "操控", "年轻", "性能"],
    visual_style: "动感驾驶氛围，强调速度线条、姿态和操控体验",
    color_palette: ["矿石白", "炭黑", "赛道蓝", "金属灰"],
    layout_preference: "斜向构图，车身姿态突出，卖点信息用短标签表达",
    image_style: "弯道、公路、城市高架、动态车身角度",
    copy_style: "有冲劲，短句有节奏，突出驾驶乐趣和性能配置",
    do: ["突出运动套件和动力配置", "强调驾驶感", "保留品牌年轻感"],
    dont: ["避免过度商务化", "避免静态沉闷排版", "避免夸张危险驾驶画面"]
  },
  {
    brand_name: "理想",
    tone_keywords: ["家庭", "舒适", "智能", "温暖"],
    visual_style: "温暖现代的家庭科技感，强调空间、陪伴和长途出行",
    color_palette: ["暖白", "石墨灰", "松木绿", "浅金"],
    layout_preference: "家庭场景与车内空间并重，卖点按家庭需求分组",
    image_style: "亲子出行、露营、城市周末、宽敞座舱",
    copy_style: "亲和、清晰、安心，强调舒适、空间和补能便利",
    do: ["强调家庭用车价值", "突出空间与舒适配置", "使用温暖真实的场景"],
    dont: ["避免性能跑车化", "避免冷冰冰参数堆叠", "避免制造续航焦虑"]
  }
];
