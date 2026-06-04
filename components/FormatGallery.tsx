"use client";

import type { PromptTemplate } from "@/data/templates";

type FormatCard = {
  title: string;
  imageSrc: string;
  template: PromptTemplate;
};

type FormatGalleryProps = {
  activeTemplateId?: string;
  onSelect: (template: PromptTemplate) => void;
};

const formatCards: FormatCard[] = [
  {
    title: "长图海报",
    imageSrc: "/long-poster-card.png",
    template: {
      template_id: "format-long-poster",
      template_name: "长图海报",
      description: "适合移动端专题页、活动落地页和长图营销内容。",
      required_fields: ["品牌", "车型", "活动主题", "核心权益", "预约转化目标"],
      optional_fields: ["头图场景", "表单字段", "权益卡片", "价格区", "合规说明"],
      example_prompt:
        "请生成一个移动端汽车营销长图海报设计方案，包含头图主视觉、核心卖点、预约表单、权益卡片、车型价格区和底部品牌口号。",
      structured_prompt_schema: {
        task_type: "生成移动端汽车营销长图海报提示词",
        material_type: "长图海报",
        target_channel: "H5落地页、活动专题页、小红书长图",
        selling_points: "头图主视觉、核心权益、预约留资、车型价格、品牌活动氛围"
      }
    }
  },
  {
    title: "Banner",
    imageSrc: "/banner-card.png",
    template: {
      template_id: "format-banner",
      template_name: "Banner",
      description: "适合官网首屏、活动横幅、信息流头图和投放素材。",
      required_fields: ["品牌", "车型", "活动标题", "主卖点", "输出尺寸"],
      optional_fields: ["场景氛围", "价格权益", "按钮文案", "投放渠道", "安全边距"],
      example_prompt:
        "请生成一张汽车营销 Banner 设计方案，突出车型主视觉、活动标题、核心权益和清爽高级的品牌氛围。",
      structured_prompt_schema: {
        task_type: "生成汽车营销 Banner 提示词",
        material_type: "Banner",
        target_channel: "官网首屏、信息流广告、活动横幅",
        selling_points: "车型主视觉、活动标题、核心权益、品牌氛围"
      }
    }
  }
];

export function FormatGallery({ activeTemplateId, onSelect }: FormatGalleryProps) {
  return (
    <section className="mx-auto grid w-full max-w-[820px] gap-4 md:grid-cols-2">
      {formatCards.map((card) => {
        return (
          <button
            key={card.template.template_id}
            type="button"
            onClick={() => onSelect(card.template)}
            className="group relative aspect-[1916/821] overflow-hidden rounded-3xl bg-neutral-100 text-left shadow-sm ring-1 ring-neutral-200 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.015] hover:shadow-xl"
          >
            <img
              src={card.imageSrc}
              alt={`${card.title} 功能入口`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute left-6 top-6 sm:left-8 sm:top-7">
              <p className="text-lg font-semibold tracking-normal text-neutral-950 sm:text-xl">{card.title}</p>
            </div>
          </button>
        );
      })}
    </section>
  );
}
