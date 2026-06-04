export type PromptTemplate = {
  template_id: string;
  template_name: string;
  description: string;
  required_fields: string[];
  optional_fields: string[];
  example_prompt: string;
  structured_prompt_schema: Record<string, string>;
};

export const templates: PromptTemplate[] = [
  {
    template_id: "used-car-promo-poster",
    template_name: "二手车促销海报",
    description: "适合单车爆款促销，突出价格、车况、首付和门店转化。",
    required_fields: ["品牌", "车型", "年款", "核心价格", "核心卖点"],
    optional_fields: ["上牌城市", "里程", "金融方案", "置换补贴"],
    example_prompt: "帮我做一张奔驰 C 级二手车促销海报，突出精品车况、低首付和限时到店礼",
    structured_prompt_schema: {
      task_type: "生成二手车促销海报提示词",
      material_type: "促销海报",
      target_channel: "朋友圈、小红书、门店海报屏",
      selling_points: "精品车况、低首付、限时权益、透明车源"
    }
  },
  {
    template_id: "inventory-clearance-poster",
    template_name: "库存清仓海报",
    description: "用于库存车批量清仓，强调限时、数量、价格下探和到店咨询。",
    required_fields: ["库存批次", "品牌范围", "优惠力度", "活动截止时间"],
    optional_fields: ["门店名称", "车型清单", "金融政策", "置换政策"],
    example_prompt: "帮我做一张宝马库存清仓海报，突出多台精品车源、价格下探和周末限时活动",
    structured_prompt_schema: {
      task_type: "生成库存清仓营销提示词",
      material_type: "清仓活动海报",
      target_channel: "社群、朋友圈、门店展架",
      selling_points: "现车充足、限时优惠、价格透明、到店优先"
    }
  },
  {
    template_id: "holiday-campaign-poster",
    template_name: "节日营销海报",
    description: "用于春节、五一、十一、年中大促等节日营销节点。",
    required_fields: ["节日名称", "品牌", "车型", "活动利益点"],
    optional_fields: ["节日视觉元素", "活动时间", "礼品", "门店地址"],
    example_prompt: "帮我做一张比亚迪五一二手车节日营销海报，突出家庭出游、低用车成本和置换补贴",
    structured_prompt_schema: {
      task_type: "生成节日营销海报提示词",
      material_type: "节日营销海报",
      target_channel: "朋友圈、小红书、抖音封面",
      selling_points: "节日权益、出行场景、置换补贴、到店礼"
    }
  },
  {
    template_id: "premium-condition-showcase",
    template_name: "精品车况展示",
    description: "适合展示检测、保养、内饰、漆面等可信车况细节。",
    required_fields: ["品牌", "车型", "车况亮点", "检测信息"],
    optional_fields: ["里程", "保养记录", "内饰照片", "质保承诺"],
    example_prompt: "帮我做一套奔驰 C 级精品车况展示图，突出原版原漆、内饰成色和检测报告",
    structured_prompt_schema: {
      task_type: "生成精品车况展示提示词",
      material_type: "车况展示长图",
      target_channel: "小红书、朋友圈、销售跟进图",
      selling_points: "检测报告、原版原漆、低里程、内饰成色"
    }
  },
  {
    template_id: "low-down-payment-finance",
    template_name: "低首付金融方案",
    description: "用于金融分期转化，强调月供、首付、审批和风险提示。",
    required_fields: ["品牌", "车型", "首付金额", "月供", "分期期数"],
    optional_fields: ["审批条件", "征信要求", "尾款方案", "保险方案"],
    example_prompt: "帮我做一张理想 L9 低首付金融方案海报，突出低首付、月供清晰和家庭舒适用车",
    structured_prompt_schema: {
      task_type: "生成金融方案物料提示词",
      material_type: "金融方案海报",
      target_channel: "朋友圈、销售私聊、门店桌牌",
      selling_points: "低首付、月供清晰、审批便捷、费用透明"
    }
  },
  {
    template_id: "brand-tone-poster",
    template_name: "品牌调性海报",
    description: "突出品牌气质与视觉语言，适合高端车、品牌专区和形象物料。",
    required_fields: ["品牌", "车型", "品牌关键词", "目标人群"],
    optional_fields: ["场景", "主标题", "辅助卖点", "尺寸"],
    example_prompt: "帮我做一张问界品牌调性海报，突出智慧豪华、家庭科技和高端新能源气质",
    structured_prompt_schema: {
      task_type: "生成品牌调性海报提示词",
      material_type: "品牌形象海报",
      target_channel: "品牌专区、朋友圈、小红书",
      selling_points: "品牌气质、目标人群、生活方式、价值认同"
    }
  },
  {
    template_id: "existing-poster-local-edit",
    template_name: "已有海报局部修改",
    description: "用于已有物料的文案、价格、车图、版式局部调整规划。",
    required_fields: ["原海报问题", "修改区域", "修改目标", "保留内容"],
    optional_fields: ["新增车型", "新增权益", "替换图片", "输出尺寸"],
    example_prompt: "我有一张奔驰 C 级海报，想保留整体高级感，只把价格区和低首付权益做得更醒目",
    structured_prompt_schema: {
      task_type: "生成已有海报局部修改提示词",
      material_type: "局部修改方案",
      target_channel: "原渠道复用",
      selling_points: "保留品牌一致性、强化转化信息、局部重排"
    }
  },
  {
    template_id: "multi-size-adaptation",
    template_name: "多尺寸适配",
    description: "把同一营销主题扩展成朋友圈、小红书、抖音封面、门店屏等尺寸。",
    required_fields: ["原始主题", "品牌", "车型", "目标尺寸"],
    optional_fields: ["主视觉保留区", "文案层级", "渠道差异", "安全边距"],
    example_prompt: "帮我把宝马 3 系促销海报适配成朋友圈、小红书封面和抖音竖版封面",
    structured_prompt_schema: {
      task_type: "生成多尺寸适配提示词",
      material_type: "多尺寸物料套组",
      target_channel: "朋友圈、小红书、抖音、门店屏",
      selling_points: "主视觉一致、尺寸安全、渠道适配、信息层级清晰"
    }
  }
];
